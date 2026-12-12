import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { MissionCentral } from '../components/additionals/MissionCentral'
import { DilemmaCards } from '../components/additionals/DilemmaCards'
import { GratitudeJar } from '../components/additionals/GratitudeJar'
import { ServiceProjects } from '../components/additionals/ServiceProjects'
import { ValuesPosters } from '../components/additionals/ValuesPosters'
import { KitBrowser } from '../components/additionals/KitBrowser'
import { KITS, type KitKey } from '../lib/print/kits'

type Section = 'missions' | 'dilemmas' | 'service' | 'gratitude' | 'posters' | KitKey
const SECTIONS: [Section, string][] = [
  ['missions', 'Mission Central'],
  ['dilemmas', 'Dilemma Cards'],
  ['service', 'Service Projects'],
  ['gratitude', 'Gratitude Jar'],
  ['posters', 'Values Posters'],
  ['reflect', 'Reflection Sheets'],
  ['peace', 'Peace Corner'],
  ['capsule', 'Time Capsule'],
  ['shoutout', 'Shout-Out Board'],
  ['heritage', 'Heritage Show-and-Tell'],
  ['helpers', 'Helper Letters'],
]

/** Additionals: other teaching materials beyond worksheets and references. */
export function AdditionalsPage() {
  const [params, setParams] = useSearchParams()
  const section: Section = SECTIONS.some(([id]) => id === params.get('section')) ? (params.get('section') as Section) : 'missions'
  return (
    <div>
      <PageHeader title="Additionals" />
      <div className="space-y-5 p-5 sm:p-8">
        <nav className="section-tabs" aria-label="Additional materials">
          {SECTIONS.map(([id, name]) => (
            <button key={id} type="button" className={section === id ? 'on' : ''} onClick={() => setParams({ section: id }, { replace: true })} aria-current={section === id ? 'page' : undefined}>
              {name}
            </button>
          ))}
        </nav>
        {section === 'missions' ? (
          <MissionCentral />
        ) : section === 'dilemmas' ? (
          <DilemmaCards />
        ) : section === 'service' ? (
          <ServiceProjects />
        ) : section === 'gratitude' ? (
          <GratitudeJar />
        ) : section === 'posters' ? (
          <ValuesPosters />
        ) : (
          <KitBrowser key={section} kit={KITS[section]} />
        )}
      </div>
    </div>
  )
}
