/** The only part of the app that talks to GitHub. */
const API = 'https://api.github.com/gists'
export const FILE = 'mandarin-path.json'

export type SyncProblem = 'token' | 'permission' | 'missing' | 'limit' | 'unreadable' | 'offline'

export class SyncError extends Error {
  constructor(readonly problem: SyncProblem) {
    super(problem)
  }
}

interface GistFile { content?: string; truncated?: boolean; raw_url: string }
interface Gist { id: string; created_at: string; files: Record<string, GistFile | undefined> }

async function request(url: string, init: RequestInit): Promise<Response> {
  let response: Response
  try {
    response = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(20_000) })
  } catch {
    throw new SyncError('offline')
  }
  if (response.ok) return response
  const { status } = response
  if (status === 401) throw new SyncError('token')
  if (status === 429 || (status === 403 && (response.headers.get('x-ratelimit-remaining') === '0' || response.headers.has('retry-after')))) {
    throw new SyncError('limit')
  }
  if (status === 403) throw new SyncError('permission')
  if (status === 404) throw new SyncError('missing')
  throw new SyncError('offline')
}

async function call<T>(token: string, path: string, method = 'GET', body?: object): Promise<T> {
  const response = await request(API + path, {
    method,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    body: body && JSON.stringify(body),
  })
  return response.json()
}

/** Finds the sync file made by another device, the oldest if there are several. */
export async function findGist(token: string): Promise<string | null> {
  const found: Gist[] = []
  for (let page = 1; ; page++) {
    const list = await call<Gist[]>(token, `?per_page=100&page=${page}`)
    found.push(...list.filter((g) => g.files[FILE]))
    if (list.length < 100) break
  }
  found.sort((a, b) => a.created_at.localeCompare(b.created_at))
  return found[0]?.id ?? null
}

export async function createGist(token: string, content: string): Promise<string> {
  try {
    const body = { description: 'Mandarin Path progress', public: false, files: { [FILE]: { content } } }
    return (await call<Gist>(token, '', 'POST', body)).id
  } catch (e) {
    // GitHub answers "not found" when the token may not write gists.
    if (e instanceof SyncError && e.problem === 'missing') throw new SyncError('permission')
    throw e
  }
}

export async function readGist(token: string, id: string): Promise<string> {
  const file = (await call<Gist>(token, `/${id}`)).files[FILE]
  if (!file) throw new SyncError('missing')
  // Large files come cut off, with a link to the whole text.
  return file.truncated ? (await request(file.raw_url, {})).text() : file.content ?? ''
}

export async function writeGist(token: string, id: string, content: string): Promise<void> {
  await call(token, `/${id}`, 'PATCH', { files: { [FILE]: { content } } })
}
