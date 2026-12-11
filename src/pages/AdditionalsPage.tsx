import { useSearchParams } from 'react-router-dom'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { MissionCentral } from '../components/additionals/MissionCentral'
import { DilemmaCards } from '../components/additionals/DilemmaCards'
import { GratitudeJar } from '../components/additionals/GratitudeJar'
import { ServiceProjects } from '../components/additionals/ServiceProjects'
import { ValuesPosters } from '../components/additionals/ValuesPosters'
import { KitBrowser } from '../components/additionals/KitBrowser'
import { KITS, type KitKey } from '../lib/print/kits'
import { dilemmas } from '../lib/dilemmas'
import { missions } from '../lib/missions'

type Section = 'missions' | 'dilemmas' | 'service' | 'gratitude' | 'posters' | KitKey
const SECTIONS: [Section, string][] = [
  ['missions', 'Mission Central'],
  ['dilemmas', 'Dilemma Cards'],
  ['service', 'Service Projects'],
  ['gratitude', 'Gratitude Jar'],
  ['posters', 'Values Posters'],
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
      <PageHeader
        title="Additionals"
        meta={
          <FactRow>
            <Fact label="missions">{missions().length}</Fact>
            <Fact label="dilemmas">{dilemmas().length}</Fact>
            <Fact label="kit templates">{Object.values(KITS).reduce((n, k) => n + k.templates.length, 0)}</Fact>
            <Fact label="levels">6</Fact>
          </FactRow>
        }
      />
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
