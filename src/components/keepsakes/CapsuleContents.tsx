import { capsules } from '../../lib/keepsakes/api'
import type { CapsuleItem, CapsuleView, Outcome } from '../../lib/keepsakes/model'
import type { Act } from './CapsuleFill'
import { Fit, PaperRoll } from './Paper'

const OUTCOMES: [Outcome, string][] = [
  ['yes', 'Came true'],
  ['partly', 'Partly'],
  ['no', 'Not at all'],
]

/** Everything that was inside, one after another. */
export function CapsuleContents({ capsule, act }: { capsule: CapsuleView; act: Act }) {
  return (
    <div className="grid grid-cols-1 gap-8">
      {(capsule.items ?? []).map((i, n) => (
        <article key={i.id} className="ks-reveal" style={{ animationDelay: `${Math.min(n, 8) * 0.14}s` }}>
          <Item item={i} capsule={capsule} act={act} />
        </article>
      ))}
    </div>
  )
}

function Item({ item, capsule, act }: { item: CapsuleItem; capsule: CapsuleView; act: Act }) {
  if (item.type === 'reflection')
    return (
      <>
        <h3 className="mb-3 text-lg font-semibold">{item.doc.title || 'Untitled reflection'}</h3>
        <Fit>
          <PaperRoll paras={item.doc.paras} sheet={item.doc.sheet} />
        </Fit>
      </>
    )
  if (item.type === 'letter')
    return (
      <div className="panel p-6 sm:p-8">
        {item.title && <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>}
        <p className="max-w-prose leading-relaxed whitespace-pre-wrap">{item.text}</p>
      </div>
    )
  if (item.type === 'photo')
    return (
      <figure className="ks-print">
        <img src={capsules.mediaUrl(capsule.id, item.mediaId)} alt={item.caption || 'Photo from the capsule'} />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    )
  if (item.type === 'voice')
    return (
      <div className="panel p-5">
        <h3 className="mb-3 font-medium">{item.caption || 'Voice note'}</h3>
        <audio controls preload="metadata" src={capsules.mediaUrl(capsule.id, item.mediaId)} className="w-full" />
      </div>
    )
  return (
    <div className="panel p-6">
      <h3 className="font-semibold">{item.question}</h3>
      <p className="mt-2 leading-relaxed whitespace-pre-wrap">{item.answer}</p>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="How did it turn out?">
        {OUTCOMES.map(([id, label]) => (
          <button key={id} type="button" className="tw-tool ks-opt" aria-pressed={item.outcome === id} onClick={() => act(() => capsules.editItem(capsule.id, item.id, { outcome: item.outcome === id ? null : id }))}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
