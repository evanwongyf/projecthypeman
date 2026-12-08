import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../lib/data-context'
import { ClassFormModal } from '../components/ClassFormModal'
import { Empty } from '../components/Empty'
import { PixelFruit, fruitFor } from '../components/PixelFruit'
import { IconClass, IconPlus } from '../components/Icons'
import { MetaItem, PageHeader } from '../components/PageHeader'

export function ClassesPage() {
  const { data, loading } = useData()
  const [adding, setAdding] = useState(false)
  const rows = useMemo(() => {
    const ids = data.classes.map((c) => c.id)
    return [...data.classes]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((cls) => ({ cls, fruit: fruitFor(cls.id, ids), roster: data.students.filter((s) => s.classId === cls.id).length }))
  }, [data])

  return (
    <>
      <PageHeader
        eyebrow="Classes"
        title="Classes"
        meta={!loading && <MetaItem label="total">{data.classes.length}</MetaItem>}
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
            <IconPlus />
            New class
          </button>
        }
      />

      <div className="p-5 sm:p-8">
        {loading ? (
          <p className="label">loading classes…</p>
        ) : rows.length === 0 ? (
          <Empty
            title="no classes yet"
            body="A class carries a school and a subject, holds its own roster, and is where you set homework."
            action={
              <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>
                <IconClass />
                Create a class
              </button>
            }
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {rows.map(({ cls, fruit, roster }) => (
              <Link
                key={cls.id}
                to={`/classes/${cls.id}`}
                className="panel row-hover flex items-center gap-3 px-3.5 py-3 transition-colors"
              >
                <PixelFruit index={fruit} size={40} />
                <h2 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight">{cls.name}</h2>
                <span className="class-count" title={`${roster} ${roster === 1 ? 'student' : 'students'}`}>
                  <span className="mono">{roster}</span>
                  <span className="label">{roster === 1 ? 'student' : 'students'}</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {adding && <ClassFormModal onClose={() => setAdding(false)} />}
    </>
  )
}

