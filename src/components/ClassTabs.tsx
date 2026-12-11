import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { useData } from '../lib/data-context'
import type { ClassRoom } from '../lib/types'
import { Fact, FactRow } from './Facts'
import { PageHeader } from './PageHeader'
import { rosterOf } from '../lib/roster'

/** A class's pages, as tabs under its header, like a student profile's. */
const TABS = [
  { to: '', label: 'Students' },
  { to: '/homework', label: 'Homework' },
  { to: '/points', label: 'Points' },
  { to: '/seating', label: 'Seating' },
  { to: '/sociogram', label: 'Sociogram' },
  { to: '/responsibilities', label: 'Responsibilities' },
  { to: '/remarks', label: 'Remarks' },
] as const

/** The header every class tab shares: the same facts on every tab, then the tabs. */
export function ClassHeader({ cls, actions }: { cls: ClassRoom; actions?: ReactNode }) {
  const { data } = useData()
  const count = rosterOf(cls, data.students).length
  const base = `/classes/${cls.id}`
  return (
    <>
      <PageHeader
        back={{ to: '/classes', label: 'All classes' }}
        title={cls.name}
        badge={cls.isFormClass ? <FormClassBadge /> : undefined}
        meta={
          <FactRow>
            {cls.school && <Fact label="school">{cls.school}</Fact>}
            {cls.subject && <Fact label="subject">{cls.subject}</Fact>}
            {cls.memberIds && (
              <Fact label="based on">{data.classes.find((c) => c.id === cls.baseClassId)?.name ?? 'own roster'}</Fact>
            )}
            <Fact label="students">{count}</Fact>
          </FactRow>
        }
        actions={actions}
      />
      <nav className="profile-tabs border-b px-5 sm:px-8 hairline" aria-label="Class sections">
        {TABS.map((t) => (
          <NavLink key={t.label} to={base + t.to} end={t.to === ''}>
            {t.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

/** Marks the teacher's own form class, on its header and in the class list. */
export function FormClassBadge({ small }: { small?: boolean }) {
  return (
    <span className={`form-badge${small ? ' sm' : ''}`} title="Your form class">
      <span aria-hidden="true">★</span> Form class
    </span>
  )
}
