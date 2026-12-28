import { useState } from 'react'
import { openReports, toggleReport } from '../engine/memory'
import { update, useProgress } from '../lib/store'
import { Pinyin, Zh } from './parts'

/** Everything marked with “This looks wrong”, to check it in one go. */
export function Reports() {
  const reports = openReports(useProgress())
  const [message, setMessage] = useState('')
  if (!reports.length) return null

  async function copy() {
    const text = reports.map((r, i) => [`${i + 1}. ${r.zh || r.about}`, r.p, r.en, r.zh && r.about].filter(Boolean).join('\n   ')).join('\n\n')
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied. Paste it into a chat or a message to have it checked.')
    } catch {
      setMessage('This browser did not allow copying.')
    }
  }

  return (
    <section>
      <h2>{reports.length} marked as wrong</h2>
      <p className="muted">Texts of the course that looked wrong to you.</p>
      <button type="button" className="button quiet" onClick={() => void copy()}>Copy the list</button>
      <p role="status">{message}</p>
      <ul className="plain mistake-cards">
        {reports.map((r) => (
          <li key={r.zh || r.about}>
            <div>
              {r.zh && <Zh className="example-zh">{r.zh}</Zh>}
              {r.p && <div><Pinyin p={r.p} /></div>}
              <div className="muted">{r.en}</div>
              <div className="muted small">{r.about}</div>
            </div>
            <button type="button" className="link" onClick={() => update((p) => toggleReport(p, r, Date.now()))}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
