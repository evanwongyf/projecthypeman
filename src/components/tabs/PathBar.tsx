import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import type { TerminalData } from '../../lib/types'
import { useData } from '../../lib/data-context'
import { useTabs } from '../../lib/tabs-context'
import { LESSON_CHAPTERS, LESSON_LEVELS, LESSON_SOURCES, LESSON_TITLES } from '../../lessons/titles'
import { humanise } from './TabBar'

export type Crumb = { label: string; to: string }

/** Each step of an address, named: "Lessons / P1 / TB-based / 1A · Ch 1 Numbers to 10". */
export function crumbsFor(path: string, data: TerminalData): Crumb[] {
  const [pathname] = path.split('?')
  const parts = pathname.split('/').filter(Boolean)
  const to = (n: number) => `/${parts.slice(0, n).join('/')}`
  const [a, b, c, d, e] = parts
  const out: Crumb[] = []

  switch (a) {
    case 'students': {
      // A student in a class is reached through that class: Classes / 2E / Rayce.
      const s = b ? data.students.find((x) => x.id === b) : undefined
      const cls = s?.classId ? data.classes.find((x) => x.id === s.classId) : undefined
      if (cls) {
        out.push({ label: 'Classes', to: '/classes' })
        out.push({ label: cls.name, to: `/classes/${cls.id}` })
      } else out.push({ label: 'Students', to: to(1) })
      if (b) out.push({ label: s ? s.preferredName || s.fullName : 'Student', to: to(2) })
      break
    }
    case 'classes':
      out.push({ label: 'Classes', to: to(1) })
      // A class's own tabs (homework, seating…) are shown by the class page itself, so the path stops at the class.
      if (b) out.push({ label: data.classes.find((x) => x.id === b)?.name ?? 'Class', to: to(2) })
      break
    case 'homework': {
      // Homework lives under its class now: Classes / 2E / Homework / Fractions.
      const hw = b ? data.homework.find((x) => x.id === b) : undefined
      const cls = hw ? data.classes.find((x) => x.id === hw.classId) : undefined
      if (cls) {
        out.push({ label: 'Classes', to: '/classes' })
        out.push({ label: cls.name, to: `/classes/${cls.id}` })
      } else out.push({ label: 'Homework', to: to(1) })
      if (b) out.push({ label: hw?.title ?? 'Homework', to: to(2) })
      break
    }
    case 'drive':
      out.push({ label: 'Drive', to: '/drive' })
      if (b) out.push({ label: 'Folder', to: to(2) })
      break
    case 'references':
      out.push({ label: 'References', to: '/references' })
      break
    case 'additionals':
      out.push({ label: 'Additionals', to: '/additionals' })
      break
    case 'worksheets':
      out.push({ label: 'Worksheet Studio', to: '/worksheets' })
      if (b) out.push({ label: b === 'library' ? 'Library' : 'Generator', to: to(2) })
      if (c) out.push({ label: 'Project', to: to(3) })
      break
    case 'documents':
      out.push({ label: 'Documents', to: to(1) })
      if (b) out.push({ label: 'Document', to: to(2) })
      break
    case 'lessons':
      out.push({ label: 'Lessons', to: to(1) })
      if (b) out.push({ label: LESSON_LEVELS[b] ?? LESSON_TITLES[b] ?? humanise(b), to: to(2) })
      if (c) out.push({ label: LESSON_SOURCES[c] ?? humanise(c), to: to(3) })
      if (d) out.push({ label: LESSON_CHAPTERS[`${b}/${c}/${d}`] ?? humanise(d), to: to(4) })
      if (e) out.push({ label: LESSON_TITLES[e] ?? humanise(e), to: to(5) })
      break
    case 'running':
      out.push({ label: 'Runs', to: to(1) })
      if (b) out.push({ label: b === 'race-lab' ? 'Race Lab' : humanise(b), to: to(2) })
      break
    case 'personal':
      if (b === 'time-capsule' || b === 'reflections') {
        out.push({ label: b === 'reflections' ? 'Reflections' : 'Time Capsules', to: to(2) })
        if (c) out.push({ label: b === 'reflections' ? 'Typewriter' : 'Capsule', to: to(3) })
        break
      }
      parts.slice(1).forEach((p, i) => out.push({ label: humanise(p), to: to(i + 2) }))
      break
    case 'finance':
      out.push({ label: 'Financial Tracker', to: to(1) })
      if (b) out.push({ label: humanise(b), to: to(2) })
      break
    case 'navigation':
      out.push({ label: 'Navigation', to: to(1) })
      if (b) out.push({ label: b === 'data-sheets' ? 'Data sheets' : humanise(b), to: to(2) })
      if (c) out.push({ label: 'Data sheet', to: to(3) })
      break
    case 'play':
      out.push({ label: 'Culinary Studio', to: '/play/culinary-studio' })
      break
    case 'admin':
      out.push(
        b === 'remarks'
          ? { label: 'Remarks Studio', to: '/admin/remarks' }
          : b === 'contact-log'
            ? { label: 'Contact Log', to: '/admin/contact-log' }
            : b === 'message-wizard'
              ? { label: 'Message Wizard', to: '/admin/message-wizard' }
              : b === 'timetable'
                ? { label: 'Timetable', to: '/admin/timetable' }
                : { label: 'Users', to: '/admin/users' }
      )
      break
    case 'settings':
      out.push({ label: 'Settings', to: to(1) })
      break
    default:
      if (a) out.push({ label: humanise(a), to: to(1) })
  }
  // Never two steps to the same place: keep the later, more specific name.
  return out.filter((c, i) => !out.slice(i + 1).some((x) => x.to === c.to))
}

/** The path of the page in front, under the tab strip. The current page is last, bold and highlighted. */
export function PathBar() {
  const { activeTab } = useTabs()
  const { data } = useData()
  const crumbs = activeTab ? crumbsFor(activeTab.path, data) : []
  if (!crumbs.length) return null
  return (
    <nav className="pathbar flex items-center gap-1 overflow-x-auto border-b px-4 py-1.5 font-mono text-[11px] hairline" aria-label="Path">
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1
        return (
          <Fragment key={i}>
            {i > 0 && (
              <span className="pathbar-sep" aria-hidden>
                /
              </span>
            )}
            {last ? (
              <span className="pathbar-current" aria-current="page">
                {c.label}
              </span>
            ) : (
              <Link to={c.to} className="pathbar-link">
                {c.label}
              </Link>
            )}
          </Fragment>
        )
      })}
    </nav>
  )
}
