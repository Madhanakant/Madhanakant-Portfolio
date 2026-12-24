import { useEffect, useState } from 'react'
import { GitHub } from './Icons'

interface Repo { id: number; name: string; html_url: string; language: string | null; pushed_at: string; fork: boolean }

const ago = (iso: string) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5)
  return days <= 0 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`
}

/** Read from GitHub's public API in the visitor's browser. Hidden if the request fails. */
export function GitHubLive() {
  const [repos, setRepos] = useState<Repo[]>([])
  useEffect(() => {
    const ctrl = new AbortController()
    fetch('https://api.github.com/users/Madhanakant/repos?sort=pushed&per_page=10', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Repo[]) => setRepos(data.filter((r) => !r.fork).slice(0, 3)))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])
  if (!repos.length) return null
  return (
    <div className="mt-20">
      <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold">
        <span aria-hidden="true" className="live-dot" />Live from my GitHub
      </h3>
      <ul className="grid gap-4 md:grid-cols-3">
        {repos.map((r) => (
          <li key={r.id}>
            <a href={r.html_url} target="_blank" rel="noreferrer" className="spotlight hover-lift block h-full rounded-xl bg-ink/80 p-5">
              <span className="flex items-center gap-2 font-medium"><GitHub size={16} /><span className="truncate">{r.name}</span></span>
              <span className="mt-2 block text-sm text-muted">{r.language ? `${r.language} · ` : ''}updated {ago(r.pushed_at)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
