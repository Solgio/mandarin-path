import { useEffect, useRef, useState } from 'react'
import HanziWriter, { type CharacterJson } from 'hanzi-writer'

export interface PadResult { slips: number; helped: boolean }

interface Props {
  hanzi: string
  data: CharacterJson
  /** Shows the strokes and an outline to follow. Otherwise the square starts empty. */
  trace: boolean
  onDone: (result: PadResult) => void
}

const HINT_AFTER = 3
const color = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

/**
 * Turns finger, pen and mouse into the one kind of event that Hanzi Writer needs.
 * Only one pointer draws at a time, and once a pen is used, the hand resting on the screen is ignored.
 */
function drawWith(box: HTMLElement, onStart: () => boolean) {
  let active: number | null = null
  let pen = false
  /** Events that wait for Hanzi Writer, when a stroke interrupts the demonstration. */
  let waiting: MouseEvent[] | null = null
  const deliver = (e: MouseEvent) => box.querySelector('svg')?.dispatchEvent(e)

  function send(type: string, e: PointerEvent) {
    const event = new MouseEvent(type, { clientX: e.clientX, clientY: e.clientY, bubbles: true, cancelable: true })
    if (waiting) waiting.push(event)
    else deliver(event)
  }

  function down(e: PointerEvent) {
    if (e.pointerType === 'pen') {
      if (active !== null && !pen) send('mouseup', e)
      pen = true
    } else if (active !== null || (pen && e.pointerType === 'touch') || e.button !== 0) return
    active = e.pointerId
    // Keep following a stroke that leaves the square.
    box.setPointerCapture(e.pointerId)
    if (onStart()) {
      waiting = []
      setTimeout(() => {
        const held = waiting ?? []
        waiting = null
        held.forEach(deliver)
      }, 50)
    }
    send('mousedown', e)
  }
  function move(e: PointerEvent) {
    if (e.pointerId === active) send('mousemove', e)
  }
  function up(e: PointerEvent) {
    if (e.pointerId !== active) return
    active = null
    send('mouseup', e)
  }
  /** The browser's own mouse and touch events would draw everything twice. */
  function block(e: Event) {
    if (!e.isTrusted) return
    e.stopPropagation()
    if (e.cancelable) e.preventDefault()
  }
  const native = ['mousedown', 'mousemove', 'mouseup', 'touchstart', 'touchmove', 'touchend']
  box.addEventListener('pointerdown', down)
  box.addEventListener('pointermove', move)
  box.addEventListener('pointerup', up)
  box.addEventListener('pointercancel', up)
  for (const type of native) box.addEventListener(type, block, { capture: true, passive: false })
  return () => {
    box.removeEventListener('pointerdown', down)
    box.removeEventListener('pointermove', move)
    box.removeEventListener('pointerup', up)
    box.removeEventListener('pointercancel', up)
    for (const type of native) box.removeEventListener(type, block, { capture: true })
  }
}

export function StrokePad({ hanzi, data, trace, onDone }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const show = useRef(() => {})
  const done = useRef(onDone)
  done.current = onDone
  const [message, setMessage] = useState('')

  useEffect(() => {
    const el = box.current
    if (!el) return
    let gone = false
    let quizzing = false
    let slips = 0
    let helped = false
    const size = () => ({ width: el.clientWidth, height: el.clientHeight, padding: el.clientWidth * 0.08 })
    const writer = HanziWriter.create(el, hanzi, {
      ...size(),
      charDataLoader: () => data,
      showCharacter: false,
      showOutline: trace,
      strokeColor: color('--ink'),
      outlineColor: color('--line'),
      highlightColor: color('--accent'),
      drawingColor: color('--accent'),
      drawingWidth: 24,
      strokeAnimationSpeed: 1.3,
      delayBetweenStrokes: 180,
    })

    /** Returns whether it had to start: from then on it needs a moment before it can take a stroke. */
    function draw() {
      if (gone || quizzing) return false
      quizzing = true
      if (!trace) void writer.hideOutline()
      setMessage(trace ? `Now you: ${data.strokes.length} ${data.strokes.length === 1 ? 'stroke' : 'strokes'}, in the same order.` : 'Write it from memory.')
      void writer.quiz({
        leniency: 1.2,
        showHintAfterMisses: HINT_AFTER,
        onMistake(stroke) {
          slips++
          if (stroke.mistakesOnStroke >= HINT_AFTER) {
            helped = true
            setMessage('Follow the stroke that lights up.')
          } else {
            setMessage(stroke.isBackwards ? 'Right line, but draw it the other way.' : `Not quite. This is stroke ${stroke.strokeNum + 1}.`)
          }
        },
        onCorrectStroke: () => setMessage(''),
        onComplete: () => void setTimeout(() => { if (!gone) done.current({ slips, helped }) }, 600),
      })
      return true
    }
    async function demonstrate() {
      if (gone) return
      quizzing = false
      writer.cancelQuiz()
      setMessage('Watch the order of the strokes.')
      void writer.showOutline()
      const run = await writer.animateCharacter()
      // Cancelled when the learner starts drawing, or asks to see it again.
      if (gone || run?.canceled) return
      await new Promise((r) => setTimeout(r, 500))
      if (!gone && !quizzing) draw()
    }

    show.current = () => { helped = true; void demonstrate() }
    // Touching the square during the demonstration starts the turn of the learner.
    const release = drawWith(el, draw)
    const resize = new ResizeObserver(() => writer.updateDimensions(size()))
    resize.observe(el)
    if (trace) void demonstrate()
    else draw()
    return () => {
      gone = true
      resize.disconnect()
      release()
      writer.cancelQuiz()
      el.replaceChildren()
    }
  }, [hanzi, data, trace])

  return (
    <div className="pad">
      <div className="cell pad-square" ref={box} role="img" aria-label="Square to draw the character in" />
      <p className="pad-message" role="status">{message}</p>
      <button type="button" className="button quiet" onClick={() => show.current()}>{trace ? 'Show again' : 'Show me'}</button>
    </div>
  )
}
