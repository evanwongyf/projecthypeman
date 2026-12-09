import { useCallback, useEffect, useState } from 'react'
import { Navigate, NavLink, useNavigate, useParams } from 'react-router-dom'
import { Fact, FactRow } from '../components/Facts'
import { IconPlus } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { Generator, type GeneratorSummary } from '../components/worksheets/Generator'
import { Library } from '../components/worksheets/Library'
import type { ProjectEntry } from '../lib/worksheet'

const SECTIONS = [
  { id: 'generator', label: 'Generator' },
  { id: 'library', label: 'Library' },
] as const

/**
 * Worksheet Studio: the Generator (set up and cook a new worksheet) and the
 * Library (every saved project, filtered, searched, sorted and opened in
 * place). Both stay mounted, so switching tabs mid-cook loses nothing.
 */
export function WorksheetStudioPage() {
  const { section, projectId } = useParams()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<ProjectEntry[]>([])
  const [loaded, setLoaded] = useState(false)
  const [summary, setSummary] = useState<GeneratorSummary | null>(null)
  const [go, setGo] = useState(0)

  const reload = useCallback(async () => {
    const res = await fetch('/api/worksheet-projects', { credentials: 'same-origin', cache: 'no-store' }).catch(() => null)
    if (res?.ok) setProjects((await res.json()) as ProjectEntry[])
    setLoaded(true)
  }, [])
  useEffect(() => {
    reload()
  }, [reload])

  // While anything is cooking, keep the library's status chips fresh.
  const cooking = projects.some((p) => p.status === 'pending' || p.status === 'running')
  useEffect(() => {
    if (!cooking) return
    const t = window.setInterval(reload, 5000)
    return () => window.clearInterval(t)
  }, [cooking, reload])

  if (section !== 'generator' && section !== 'library') return <Navigate to="/worksheets/generator" replace />
  const onGenerator = section === 'generator'
  const levels = new Set(projects.map((p) => p.level).filter(Boolean)).size

  return (
    <>
      <PageHeader
        title="Worksheet Studio"
        meta={
          onGenerator ? (
            summary && (
              <FactRow>
                <Fact label="level">{summary.level}</Fact>
                <Fact label="mode">{summary.mode}</Fact>
                <Fact label="parts">{summary.parts}</Fact>
                <Fact label="questions" tone={summary.total > 40 ? 'var(--overdue)' : undefined}>
                  {summary.total}
                </Fact>
              </FactRow>
            )
          ) : (
            <FactRow>
              <Fact label="projects">{projects.length}</Fact>
              <Fact label="levels">{levels}</Fact>
              <Fact label="subject">Maths</Fact>
            </FactRow>
          )
        }
        actions={
          onGenerator ? (
            <button type="button" className="btn btn-primary" onClick={() => setGo((n) => n + 1)} disabled={!summary?.ready || summary.busy}>
              {summary?.busy ? 'Cooking…' : 'Generate worksheet'}
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => navigate('/worksheets/generator')}>
              <IconPlus />
              New worksheet
            </button>
          )
        }
      />
      <nav className="profile-tabs border-b px-5 sm:px-8 hairline" aria-label="Worksheet Studio sections">
        {SECTIONS.map((s) => (
          <NavLink key={s.id} to={`/worksheets/${s.id}`}>
            {s.label}
            {s.id === 'library' && loaded ? <span className="ml-1.5 opacity-60">{projects.length}</span> : null}
          </NavLink>
        ))}
      </nav>

      <div hidden={!onGenerator}>
        <Generator go={go} onSummary={setSummary} onCooked={reload} onOpenProject={(id) => navigate(`/worksheets/library/${id}`)} />
      </div>
      <div hidden={onGenerator}>
        <Library projects={projects} loaded={loaded} openId={projectId ?? null} reload={reload} />
      </div>
    </>
  )
}
