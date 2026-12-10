import { useSearchParams } from 'react-router-dom'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { MissionCentral } from '../components/additionals/MissionCentral'
import { missions } from '../lib/missions'

type Section = 'missions'
const SECTIONS: [Section, string][] = [['missions', 'Mission Central']]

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
        {section === 'missions' && <MissionCentral />}
      </div>
    </div>
  )
}
