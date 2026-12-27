import { useState, type FormEvent } from 'react'
import type { SyncProblem } from '../lib/gist'
import { connect, disconnect, syncNow, useSync } from '../lib/sync'

const TOKEN_PAGE = 'https://github.com/settings/tokens/new?scopes=gist&description=Mandarin%20Path'

const PROBLEMS: Record<SyncProblem, string> = {
  token: 'GitHub did not accept the token. It may be mistyped or expired. Create a new one and paste it here.',
  permission: 'This token may not write gists. Create a new one with the “gist” box ticked.',
  missing: 'The sync file is no longer on GitHub. Turn sync off and on again to create a new one.',
  limit: 'GitHub is asking to slow down. The app will try again later.',
  unreadable: 'The sync file on GitHub is damaged, so nothing was changed. Delete it on GitHub, then turn sync off and on again.',
  offline: 'GitHub could not be reached. Your progress is safe here and will be sent later.',
}

/** Problems that do not go away by themselves. */
export const needsAttention = (problem?: SyncProblem) => !!problem && problem !== 'offline' && problem !== 'limit'

export function SyncCard() {
  const { gist, last, busy, problem } = useSync()
  const [token, setToken] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (token.trim() && await connect(token.trim())) setToken('')
  }

  const form = (
    <form className="sync-form" onSubmit={(e) => void submit(e)}>
      <label className="field">
        GitHub token
        <input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="ghp_…" autoComplete="off" spellCheck={false} />
      </label>
      <button type="submit" className="button" disabled={busy || !token.trim()}>{busy ? 'Connecting…' : gist ? 'Use new token' : 'Turn on sync'}</button>
    </form>
  )
  const tokenLink = <a href={TOKEN_PAGE} target="_blank" rel="noreferrer">Create a token on GitHub</a>

  return (
    <section className="card">
      <h2>Sync between devices</h2>
      {gist ? (
        <>
          <p>Sync is on. To add another device, open this page there and turn on sync with the same GitHub account.</p>
          {problem === 'token' || problem === 'permission' ? <><p>{tokenLink}</p>{form}</> : null}
          <div className="row">
            <button type="button" className="button quiet" disabled={busy} onClick={() => void syncNow()}>Sync now</button>
            <button type="button" className="button quiet" onClick={disconnect}>Turn off here</button>
            <a href={`https://gist.github.com/${gist}`} target="_blank" rel="noreferrer">See the file</a>
          </div>
        </>
      ) : (
        <>
          <p>Study on your phone and your computer with the same progress. It is kept in a file in your own GitHub account.</p>
          <ol className="sync-steps">
            <li>{tokenLink}. The right box, “gist”, is already ticked. Choose how long it lasts, then press “Generate token” at the bottom.</li>
            <li>Copy the token, a kind of password that GitHub shows only once, and paste it here.</li>
            <li>Do the same on your other device.</li>
          </ol>
          {form}
          <p className="muted small">
            The token is saved only on this device, and it can only reach your gists. The file is unlisted: it cannot be
            searched for, but anyone who has its link can read it. It holds your answers and scores, not your name.
          </p>
        </>
      )}
      <p role="status">
        {problem ? PROBLEMS[problem] : gist && busy ? 'Syncing…' : gist && last ? `Last synced ${new Date(last).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}.` : ''}
      </p>
    </section>
  )
}
