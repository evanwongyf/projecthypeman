import type { ReactNode } from 'react'
import './p5.css'
import { sp } from './p4'
import { toward, type P } from './p5g'

/**
 * Mathematics Around Us for Primary 5: the things the maths lives on, drawn
 * to look like the real thing. A phone with a video app, an e-wallet and a
 * fitness tracker; a petrol pump and a fuel gauge; a utility bill; a car-park
 * sign; a money changer's board; a wet-market scale; sale tags; a café bill
 * with service charge and GST; a bank passbook; a water-efficiency label;
 * mobile data plans; and drawn objects whose angles and shapes the decks ask
 * about — scissors, a ceiling fan, a yellow box junction, an ironing board, a
 * sailboat, a roof, a kite, hangers, stair railings and a truss bridge.
 * Every name, shop and price here is our own.
 */

const INK = '#1d2238'
export const cash = (x: number) => `$${(Math.round(x * 100) / 100).toFixed(2)}`
const r2 = (x: number) => Math.round(x * 100) / 100

// ===========================================================================
// A phone, and the apps on it
// ===========================================================================

export function Phone({ app, sub, children, tone = '#e8423f', time = '9:41', width = 15 }: { app: string; sub?: string; children: ReactNode; tone?: string; time?: string; width?: number }) {
  return (
    <div className="a5-phone" style={{ width: `${width}em` }}>
      <div className="a5-phone-notch" />
      <div className="a5-phone-status">
        <b>{time}</b>
        <span>
          <i className="a5-sig" />
          <i className="a5-wifi" />
          <i className="a5-batt" />
        </span>
      </div>
      <div className="a5-phone-app" style={{ background: tone }}>
        <b>{app}</b>
        {sub && <small>{sub}</small>}
      </div>
      <div className="a5-phone-body">{children}</div>
      <div className="a5-phone-home" />
    </div>
  )
}

/** A video app's list: thumbnails, titles and view counts. */
export function VideoList({ items }: { items: { title: string; by: string; views: number; ago: string; hue: number; mins: string }[] }) {
  return (
    <div className="a5-videos">
      {items.map((v, i) => (
        <div key={i} className="a5-video">
          <div className="a5-thumb" style={{ background: `linear-gradient(135deg, hsl(${v.hue} 75% 62%), hsl(${v.hue + 40} 70% 42%))` }}>
            <i className="a5-play" />
            <small>{v.mins}</small>
          </div>
          <div className="a5-video-meta">
            <b>{v.title}</b>
            <span>
              {v.by} · {sp(v.views)} views · {v.ago}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

/** An e-wallet's checkout: the balance, the cart and what it comes to. */
export function WalletCart({ balance, items, shop }: { balance: number; items: { name: string; qty: number; each: number }[]; shop: string }) {
  return (
    <div className="a5-wallet">
      <div className="a5-wallet-bal">
        <small>wallet balance</small>
        <b>{cash(balance)}</b>
      </div>
      <div className="a5-wallet-shop">{shop}</div>
      {items.map((it) => (
        <div key={it.name} className="a5-wallet-row">
          <span>
            {it.qty} × {it.name}
          </span>
          <span>{cash(it.each)} each</span>
        </div>
      ))}
      <div className="a5-wallet-pay">
        <span>to pay</span>
        <b>?</b>
      </div>
      <div className="a5-wallet-btn">slide to pay ›››</div>
    </div>
  )
}

/** A fitness tracker's day. */
export function FitApp({ bpm, steps, km, mins, kcal }: { bpm: number; steps: number; km: string; mins: number; kcal: number }) {
  return (
    <div className="a5-fit">
      <div className="a5-fit-ring">
        <svg viewBox="-22 -22 44 44">
          <circle r={18} fill="none" stroke="#2a2f44" strokeWidth={5} />
          <circle r={18} fill="none" stroke="#4fc35a" strokeWidth={5} strokeDasharray={`${(Math.min(steps, 10000) / 10000) * 113} 113`} transform="rotate(-90)" strokeLinecap="round" />
        </svg>
        <div>
          <b>{sp(steps)}</b>
          <small>steps today</small>
        </div>
      </div>
      <div className="a5-fit-tiles">
        <div>
          <small>heart rate</small>
          <b>
            {bpm} <i>bpm</i>
          </b>
          <svg viewBox="0 0 60 12" className="a5-fit-ekg">
            <polyline points="0,7 10,7 13,2 16,11 19,7 30,7 33,1 36,11 39,7 50,7 53,3 56,10 60,7" fill="none" stroke="#e8423f" strokeWidth={1.3} />
          </svg>
        </div>
        <div>
          <small>distance</small>
          <b>
            {km} <i>km</i>
          </b>
        </div>
        <div>
          <small>active time</small>
          <b>
            {mins} <i>min</i>
          </b>
        </div>
        <div>
          <small>energy</small>
          <b>
            {kcal} <i>kcal</i>
          </b>
        </div>
      </div>
    </div>
  )
}

/** A currency app: one Singapore dollar in another currency. */
export function FxApp({ from = 'SGD', to, rate, amount = 1 }: { from?: string; to: string; rate: number; amount?: number }) {
  return (
    <div className="a5-fx">
      <div className="a5-fx-row">
        <span className="a5-fx-code">{from}</span>
        <b>{amount.toFixed(2)}</b>
      </div>
      <div className="a5-fx-swap">⇅</div>
      <div className="a5-fx-row">
        <span className="a5-fx-code">{to}</span>
        <b>{(amount * rate).toFixed(2)}</b>
      </div>
      <small>
        1 {from} = {rate} {to} · rates move every day
      </small>
    </div>
  )
}

/** Storage on a phone: how much each kind of thing takes up. */
export function StorageBar({ total, parts }: { total: number; parts: { name: string; gb: number; colour: string }[] }) {
  const used = parts.reduce((s, p) => s + p.gb, 0)
  return (
    <div className="a5-storage">
      <div className="a5-storage-head">
        <b>{r2(used)} GB</b> of {total} GB used
      </div>
      <div className="a5-storage-bar">
        {parts.map((p) => (
          <i key={p.name} style={{ width: `${(p.gb / total) * 100}%`, background: p.colour }} />
        ))}
      </div>
      {parts.map((p) => (
        <div key={p.name} className="a5-storage-row">
          <i style={{ background: p.colour }} />
          <span>{p.name}</span>
          <b>{p.gb} GB</b>
        </div>
      ))}
    </div>
  )
}

/** Mobile data plans side by side. */
export function PlanCards({ plans }: { plans: { name: string; gb: number; price: number; days?: number; tone: string; extra?: string }[] }) {
  return (
    <div className="a5-plans">
      {plans.map((p) => (
        <div key={p.name} className="a5-plan" style={{ borderColor: p.tone }}>
          <div className="a5-plan-name" style={{ background: p.tone }}>
            {p.name}
          </div>
          <b className="a5-plan-gb">{p.gb} GB</b>
          <span>mobile data{p.days ? ` · ${p.days} days` : ''}</span>
          <b className="a5-plan-price">{cash(p.price)}</b>
          {p.extra && <small>{p.extra}</small>}
        </div>
      ))}
    </div>
  )
}

/** A shopping app's spin-and-win wheel, landed on a multiplier. */
export function SpinWin({ spent, multiplier }: { spent: number; multiplier: string }) {
  const segs = ['× 10', '× 50', '× 100', '× 20', '× 200', '× 30', '× 1000', '× 40']
  return (
    <div className="a5-spin">
      <svg viewBox="-24 -26 48 50">
        {segs.map((t, i) => {
          const a0 = (i * 2 * Math.PI) / segs.length - Math.PI / 2
          const a1 = ((i + 1) * 2 * Math.PI) / segs.length - Math.PI / 2
          const m = (a0 + a1) / 2
          return (
            <g key={i}>
              <path d={`M0 0 L ${20 * Math.cos(a0)} ${20 * Math.sin(a0)} A 20 20 0 0 1 ${20 * Math.cos(a1)} ${20 * Math.sin(a1)} Z`} fill={t === multiplier ? '#ffd23f' : i % 2 ? '#ff7a59' : '#ff9f43'} stroke="#fff" strokeWidth={0.6} />
              <text x={13 * Math.cos(m)} y={13 * Math.sin(m)} fontSize={3.4} textAnchor="middle" dominantBaseline="central" fill={INK} fontWeight={800} transform={`rotate(${(m * 180) / Math.PI + 90} ${13 * Math.cos(m)} ${13 * Math.sin(m)})`}>
                {t}
              </text>
            </g>
          )
        })}
        <circle r={4} fill="#fff" stroke={INK} strokeWidth={0.6} />
        <path d="M0 -25 L 3 -19 L -3 -19 Z" fill="#e8423f" stroke={INK} strokeWidth={0.5} />
      </svg>
      <div className="a5-spin-say">
        You spent <b>{cash(spent)}</b> · you won <b>{multiplier}</b> coins on every dollar
      </div>
    </div>
  )
}

// ===========================================================================
// Petrol: the pump and the gauge
// ===========================================================================

/** The display on a petrol pump: amount, litres and price per litre. */
export function Pump({ amount, litres, price, grade = '95', brand = 'GoFuel' }: { amount?: string; litres?: string; price: number; grade?: string; brand?: string }) {
  return (
    <div className="a5-pump">
      <div className="a5-pump-top">
        <b>{brand}</b>
        <span className="a5-pump-grade">{grade}</span>
      </div>
      <div className="a5-pump-lcd">
        <div>
          <small>SALE $</small>
          <b>{amount ?? '- - . - -'}</b>
        </div>
        <div>
          <small>LITRES</small>
          <b>{litres ?? '- - . - -'}</b>
        </div>
        <div className="is-price">
          <small>$ / LITRE</small>
          <b>{price.toFixed(2)}</b>
        </div>
      </div>
      <div className="a5-pump-nozzle">
        <i />
        <span>lift nozzle · select grade</span>
      </div>
    </div>
  )
}

/** A car's fuel gauge, from E to F, with the needle at `level` (0 to 1). */
export function FuelGauge({ level, size = 11 }: { level: number; size?: number }) {
  const ang = (f: number) => Math.PI + f * Math.PI
  const pt = (f: number, r: number): P => [r * Math.cos(ang(f)), r * Math.sin(ang(f))]
  const n = pt(level, 15)
  return (
    <svg className="a5-gauge" viewBox="-21 -21 42 26" style={{ width: `${size}em` }}>
      <path d="M -20 0 A 20 20 0 0 1 20 0" fill="#1b2030" stroke="#3b425c" strokeWidth={1.4} />
      <path d={`M ${pt(0, 17)[0]} ${pt(0, 17)[1]} A 17 17 0 0 1 ${pt(0.12, 17)[0]} ${pt(0.12, 17)[1]}`} stroke="#e8423f" strokeWidth={2.4} fill="none" />
      {[0, 0.25, 0.5, 0.75, 1].map((f) => {
        const a = pt(f, 17.5)
        const b = pt(f, f === 0.5 ? 13.5 : 14.8)
        return <line key={f} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={f === 0.5 ? 1 : 0.7} />
      })}
      {[0.125, 0.375, 0.625, 0.875].map((f) => {
        const a = pt(f, 17.5)
        const b = pt(f, 16)
        return <line key={f} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#9aa3b5" strokeWidth={0.5} />
      })}
      <text x={pt(0, 11)[0]} y={-1.5} fill="#e8423f" fontSize={3.4} fontWeight={800} textAnchor="middle">
        E
      </text>
      <text x={pt(1, 11)[0]} y={-1.5} fill="#fff" fontSize={3.4} fontWeight={800} textAnchor="middle">
        F
      </text>
      <text x={pt(0.25, 10)[0]} y={pt(0.25, 10)[1] + 1} fill="#c9d0e0" fontSize={2.3} textAnchor="middle">
        ¼
      </text>
      <text x={0} y={-9.6} fill="#c9d0e0" fontSize={2.3} textAnchor="middle">
        ½
      </text>
      <text x={pt(0.75, 10)[0]} y={pt(0.75, 10)[1] + 1} fill="#c9d0e0" fontSize={2.3} textAnchor="middle">
        ¾
      </text>
      <g transform="translate(-2.4 -6) scale(0.32)" fill="#c9d0e0">
        <rect x={0} y={0} width={9} height={13} rx={1} />
        <rect x={1.5} y={1.5} width={6} height={4} fill="#1b2030" />
        <path d="M9 3 L12 5 L12 12 L14 12" fill="none" stroke="#c9d0e0" strokeWidth={1.4} />
      </g>
      <line x1={0} y1={0} x2={n[0]} y2={n[1]} stroke="#ff7a1a" strokeWidth={1.3} strokeLinecap="round" />
      <circle r={2.2} fill="#3b425c" stroke="#9aa3b5" strokeWidth={0.5} />
    </svg>
  )
}

// ===========================================================================
// Bills, boards and receipts
// ===========================================================================

/** A household utility bill: usage × rate for each service, then GST. */
export function UtilityBill({ name, acct, period, rows, gstPct = 9 }: { name: string; acct: string; period: string; rows: { item: string; usage?: string; rate?: string; amount: number }[]; gstPct?: number }) {
  const sub = rows.reduce((s, r) => s + r.amount, 0)
  const gst = r2((sub * gstPct) / 100)
  return (
    <div className="a5-bill">
      <div className="a5-bill-top">
        <div className="a5-bill-logo">
          <i />
          <b>CityPower &amp; Water</b>
        </div>
        <div className="a5-bill-acct">
          <span>{name}</span>
          <span>Account {acct}</span>
          <span>{period}</span>
        </div>
      </div>
      <div className="a5-bill-title">Breakdown of current charges</div>
      <table className="a5-bill-table">
        <thead>
          <tr>
            <th>service</th>
            <th>usage</th>
            <th>rate ($)</th>
            <th>amount ($)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item}>
              <td>{r.item}</td>
              <td>{r.usage ?? ''}</td>
              <td>{r.rate ?? ''}</td>
              <td>{r.amount.toFixed(2)}</td>
            </tr>
          ))}
          <tr className="is-sub">
            <td colSpan={3}>subtotal</td>
            <td>{sub.toFixed(2)}</td>
          </tr>
          <tr>
            <td colSpan={3}>GST {gstPct}%</td>
            <td>{gst.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <div className="a5-bill-total">
        <span>Total amount due</span>
        <b>{cash(sub + gst)}</b>
      </div>
    </div>
  )
}

/** The blue sign at a car-park entrance. */
export function ParkingSign({ name, rows, note }: { name: string; rows: { when: string; rate: string }[]; note?: string }) {
  return (
    <div className="a5-psign">
      <div className="a5-psign-head">
        <i>P</i>
        <div>
          <b>{name}</b>
          <small>parking charges</small>
        </div>
      </div>
      {rows.map((r) => (
        <div key={r.when} className="a5-psign-row">
          <span>{r.when}</span>
          <b>{r.rate}</b>
        </div>
      ))}
      {note && <div className="a5-psign-note">{note}</div>}
      <div className="a5-psign-gantry">
        <span>SEASON</span>
        <span>HOURLY</span>
      </div>
    </div>
  )
}

/** A money changer's lit board: what the shop pays for your notes and what it sells them for. */
export function FxBoard({ title, rows }: { title: string; rows: { code: string; name: string; per: number; buy: string; sell: string; flag: string[] }[] }) {
  return (
    <div className="a5-fxboard">
      <div className="a5-fxboard-head">
        <b>{title}</b>
        <span>licensed money changer</span>
      </div>
      <div className="a5-fxboard-grid">
        <span className="is-h">currency</span>
        <span className="is-h">unit</span>
        <span className="is-h">we buy</span>
        <span className="is-h">we sell</span>
        {rows.flatMap((r) => [
          <span key={`${r.code}n`} className="a5-fx-cur">
            <i className="a5-flag" style={{ background: `linear-gradient(${r.flag.map((c, i) => `${c} ${(i * 100) / r.flag.length}% ${((i + 1) * 100) / r.flag.length}%`).join(', ')})` }} />
            <b>{r.code}</b>
            <small>{r.name}</small>
          </span>,
          <span key={`${r.code}u`} className="is-led">
            {r.per}
          </span>,
          <span key={`${r.code}b`} className="is-led">
            {r.buy}
          </span>,
          <span key={`${r.code}s`} className="is-led">
            {r.sell}
          </span>,
        ])}
      </div>
      <div className="a5-fxboard-foot">S$ for each unit shown · rates as at 10:00 am</div>
    </div>
  )
}

/** A digital scale at a wet-market stall. */
export function ScaleLCD({ item, weight, per, total, perUnit = 'kg' }: { item: string; weight: string; per: string; total: string; perUnit?: string }) {
  return (
    <div className="a5-scale">
      <div className="a5-scale-pan">
        <span>{item}</span>
      </div>
      <div className="a5-scale-body">
        <div>
          <small>WEIGHT kg</small>
          <b>{weight}</b>
        </div>
        <div>
          <small>PRICE $/{perUnit}</small>
          <b>{per}</b>
        </div>
        <div className="is-total">
          <small>TOTAL $</small>
          <b>{total}</b>
        </div>
      </div>
    </div>
  )
}

/** A red sale tag hanging on a string. */
export function SaleTag({ item, was, off, now, tone = '#e8423f' }: { item: string; was: string; off?: string; now?: string; tone?: string }) {
  return (
    <div className="a5-tag" style={{ ['--tag' as string]: tone }}>
      <i className="a5-tag-hole" />
      <small>{item}</small>
      {off && <b className="a5-tag-off">{off}</b>}
      <span className={now ? 'is-was' : ''}>usual {was}</span>
      {now && <b className="a5-tag-now">now {now}</b>}
    </div>
  )
}

/** A café bill: items, a 10% service charge, then 9% GST on the lot. */
export function CafeBill({ shop, table, items, svc = true, gst = true, hide = [] }: { shop: string; table: string; items: { qty: number; name: string; price: number }[]; svc?: boolean; gst?: boolean; hide?: ('svc' | 'gst' | 'total')[] }) {
  const sub = items.reduce((s, it) => s + it.qty * it.price, 0)
  const sc = svc ? r2(sub * 0.1) : 0
  const g = gst ? r2((sub + sc) * 0.09) : 0
  return (
    <div className="a5-cafe">
      <h4>{shop}</h4>
      <p>
        Table {table} · 2 pax · cashier 03
      </p>
      <hr />
      {items.map((it) => (
        <div key={it.name} className="a5-cafe-line">
          <span>{it.qty}</span>
          <span>{it.name}</span>
          <span>{(it.qty * it.price).toFixed(2)}</span>
        </div>
      ))}
      <hr />
      <div className="a5-cafe-line is-tot">
        <span />
        <span>Subtotal</span>
        <span>{sub.toFixed(2)}</span>
      </div>
      {svc && (
        <div className="a5-cafe-line is-tot">
          <span />
          <span>Service charge 10%</span>
          <span>{hide.includes('svc') ? '?' : sc.toFixed(2)}</span>
        </div>
      )}
      {gst && (
        <div className="a5-cafe-line is-tot">
          <span />
          <span>GST 9%</span>
          <span>{hide.includes('gst') ? '?' : g.toFixed(2)}</span>
        </div>
      )}
      <div className="a5-cafe-line is-grand">
        <span />
        <span>TOTAL</span>
        <span>{hide.includes('total') ? '?' : cash(sub + sc + g)}</span>
      </div>
      <p className="a5-cafe-thanks">Thank you! Please come again</p>
    </div>
  )
}

/** A page of a bank passbook. */
export function Passbook({ bank, name, rows }: { bank: string; name: string; rows: { date: string; what: string; out?: string; in?: string; bal: string }[] }) {
  return (
    <div className="a5-pass">
      <div className="a5-pass-head">
        <b>{bank}</b>
        <span>savings account · {name}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>date</th>
            <th>particulars</th>
            <th>withdrawal</th>
            <th>deposit</th>
            <th>balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r.what.toLowerCase().includes('interest') ? 'is-int' : ''}>
              <td>{r.date}</td>
              <td>{r.what}</td>
              <td>{r.out ?? ''}</td>
              <td>{r.in ?? ''}</td>
              <td>{r.bal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** The water-efficiency label on a washing machine: more ticks, less water. */
export function WaterLabel({ ticks, litres, model }: { ticks: number; litres: string; model: string }) {
  return (
    <div className="a5-wlabel">
      <div className="a5-wlabel-head">Water Efficiency</div>
      <div className="a5-wlabel-drop">
        <svg viewBox="0 0 40 50">
          <path d="M20 2 C 20 2, 4 22, 4 32 A 16 16 0 0 0 36 32 C 36 22, 20 2, 20 2 Z" fill="#2b8fd6" stroke="#145b91" strokeWidth={1.5} />
          {[...Array(4)].map((_, i) => (
            <text key={i} x={9 + i * 7.4} y={36} fontSize={7} fill={i < ticks ? '#fff' : '#7fb8e6'} fontWeight={900} textAnchor="middle">
              ✓
            </text>
          ))}
        </svg>
        <b>{['', 'GOOD', 'VERY GOOD', 'EXCELLENT', 'EXCELLENT'][ticks]}</b>
      </div>
      <div className="a5-wlabel-row">
        <span>water used per wash (10 kg load)</span>
        <b>{litres}</b>
      </div>
      <div className="a5-wlabel-foot">model {model} · more ticks, less water</div>
    </div>
  )
}

/** A battery or a download bar, filled to a percentage. */
export function Meter({ pct, label, tone = '#4fc35a' }: { pct: number; label: string; tone?: string }) {
  return (
    <div className="a5-meter">
      <span>{label}</span>
      <div className="a5-meter-bar">
        <i style={{ width: `${pct}%`, background: tone }} />
      </div>
      <b>{pct}%</b>
    </div>
  )
}

/** A product box's label: what is inside and how big it is. */
export function PackLabel({ name, size, price, note, tone = '#2f8a42' }: { name: string; size: string; price?: string; note?: string; tone?: string }) {
  return (
    <div className="a5-pack" style={{ ['--pack' as string]: tone }}>
      <b>{name}</b>
      <span className="a5-pack-size">{size}</span>
      {price && <span className="a5-pack-price">{price}</span>}
      {note && <small>{note}</small>}
    </div>
  )
}

// ===========================================================================
// Drawn objects with their angles and shapes
// ===========================================================================

type Lab = { at: P; text: string; colour?: string }
const labs = (ls: Lab[], fs = 3.2) =>
  ls.map((l, i) => (
    <text key={i} x={l.at[0]} y={l.at[1]} fontSize={fs} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={l.colour ?? '#c0302c'} className="a5-art-lab">
      {l.text}
    </text>
  ))

const arc = (o: P, d0: number, d1: number, r: number, colour = '#e8423f') => {
  const a = toward(o, d0, r)
  const b = toward(o, d1, r)
  let sweep = d1 - d0
  while (sweep < 0) sweep += 360
  return <path d={`M ${a[0]} ${a[1]} A ${r} ${r} 0 ${sweep > 180 ? 1 : 0} 0 ${b[0]} ${b[1]}`} fill="none" stroke={colour} strokeWidth={0.6} />
}

/** An open pair of scissors: where the blades cross are two pairs of vertically opposite angles. */
export function Scissors({ open = 40, labels = ['a', 'b', 'c', 'd'], values }: { open?: number; labels?: string[]; values?: string[] }) {
  const O: P = [50, 30]
  const h = open / 2
  const t = (s: string, i: number) => values?.[i] ?? s
  const blade1 = [toward(O, 180 + h, 4), toward(O, h, 40)]
  const blade2 = [toward(O, 180 - h, 4), toward(O, -h, 40)]
  const ring = (d: number) => toward(O, d, 26)
  return (
    <svg className="a5-art" viewBox="0 0 100 60">
      <rect width={100} height={60} fill="#f4efe6" />
      <rect x={0} y={48} width={100} height={12} fill="#e3d7c3" />
      {[180 + h, 180 - h].map((d, i) => {
        const c = ring(d)
        return (
          <g key={i}>
            <line x1={O[0]} y1={O[1]} x2={c[0]} y2={c[1]} stroke={i ? '#e8423f' : '#1f6fd0'} strokeWidth={3} strokeLinecap="round" />
            <ellipse cx={c[0]} cy={c[1]} rx={7} ry={4.4} fill="none" stroke={i ? '#e8423f' : '#1f6fd0'} strokeWidth={2.6} transform={`rotate(${-d} ${c[0]} ${c[1]})`} />
          </g>
        )
      })}
      <polygon points={`${O[0]},${O[1] - 1.4} ${blade1[1][0]},${blade1[1][1]} ${O[0] + 1},${O[1] + 1.2}`} fill="#c9d1de" stroke="#5a6274" strokeWidth={0.5} />
      <polygon points={`${O[0]},${O[1] + 1.4} ${blade2[1][0]},${blade2[1][1]} ${O[0] + 1},${O[1] - 1.2}`} fill="#dfe5ee" stroke="#5a6274" strokeWidth={0.5} />
      <circle cx={O[0]} cy={O[1]} r={1.5} fill="#5a6274" />
      {arc(O, -h, h, 9)}
      {arc(O, h, 180 - h, 6, '#1f6fd0')}
      {arc(O, 180 - h, 180 + h, 9)}
      {arc(O, 180 + h, 360 - h, 6, '#1f6fd0')}
      {labs([
        { at: toward(O, 0, 12.5), text: t(labels[0], 0) },
        { at: toward(O, 90, 10), text: t(labels[1], 1), colour: '#1f4f8f' },
        { at: toward(O, 180, 12.5), text: t(labels[2], 2) },
        { at: toward(O, 270, 10), text: t(labels[3], 3), colour: '#1f4f8f' },
      ])}
    </svg>
  )
}

/** A ceiling fan seen from below: its blades are angles at a point. */
export function CeilingFan({ blades = 3, labels, values, start = 90 }: { blades?: number; labels?: string[]; values?: string[]; start?: number }) {
  const O: P = [50, 32]
  const step = 360 / blades
  return (
    <svg className="a5-art" viewBox="0 0 100 64">
      <rect width={100} height={64} fill="#eef1f6" />
      {[...Array(blades)].map((_, i) => {
        const d = start + i * step
        const tip = toward(O, d, 27)
        const l = toward(O, d + 7, 23)
        const r = toward(O, d - 7, 23)
        const b1 = toward(O, d + 14, 6)
        const b2 = toward(O, d - 14, 6)
        return <path key={i} d={`M ${b1[0]} ${b1[1]} L ${l[0]} ${l[1]} Q ${tip[0]} ${tip[1]} ${r[0]} ${r[1]} L ${b2[0]} ${b2[1]} Z`} fill="#b98a5a" stroke="#6b4a24" strokeWidth={0.6} />
      })}
      <circle cx={O[0]} cy={O[1]} r={6} fill="#dfe3ea" stroke="#5a6274" strokeWidth={0.7} />
      <circle cx={O[0]} cy={O[1]} r={2} fill="#9aa3b5" />
      {[...Array(blades)].map((_, i) => {
        const d0 = start + i * step
        return <g key={i}>{arc(O, d0, d0 + step, 9 + (i % 2) * 1.5, i % 2 ? '#1f6fd0' : '#e8423f')}</g>
      })}
      {labs(
        [...Array(blades)].map((_, i) => ({ at: toward(O, start + (i + 0.5) * step, 14.5), text: values?.[i] ?? labels?.[i] ?? '', colour: i % 2 ? '#1f4f8f' : '#c0302c' }))
      )}
    </svg>
  )
}

/** A yellow box junction painted on the road: the criss-cross lines make vertically opposite angles. */
export function YellowBox({ labels = ['a', 'b', 'c', 'd'], values }: { labels?: string[]; values?: string[] }) {
  const O: P = [50, 35]
  const t = (i: number) => values?.[i] ?? labels[i]
  const hw = 22
  const hh = 16
  const d = (Math.atan2(hh, hw) * 180) / Math.PI
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#5d6270" />
      <rect x={0} y={14} width={100} height={42} fill="#4b505d" />
      <rect x={34} y={0} width={32} height={70} fill="#4b505d" />
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={i * 10 + 2} y={34.6} width={5} height={0.8} fill="#e9e9e9" opacity={i > 2 && i < 7 ? 0 : 0.9} />
      ))}
      <rect x={O[0] - hw} y={O[1] - hh} width={2 * hw} height={2 * hh} fill="none" stroke="#ffd400" strokeWidth={1.4} />
      {[-hw, -hw / 2, 0, hw / 2].map((x) => (
        <line key={`p${x}`} x1={O[0] + x} y1={O[1] - hh} x2={O[0] + x + hw / 2 > O[0] + hw ? O[0] + hw : O[0] + x + hw} y2={O[1] + hh} stroke="#ffd400" strokeWidth={0.6} opacity={0.65} />
      ))}
      <line x1={O[0] - hw} y1={O[1] - hh} x2={O[0] + hw} y2={O[1] + hh} stroke="#ffd400" strokeWidth={1.6} />
      <line x1={O[0] - hw} y1={O[1] + hh} x2={O[0] + hw} y2={O[1] - hh} stroke="#ffd400" strokeWidth={1.6} />
      {arc(O, -d, d, 7, '#ff5a5a')}
      {arc(O, d, 180 - d, 5, '#7cc0ff')}
      {arc(O, 180 - d, 180 + d, 7, '#ff5a5a')}
      {arc(O, 180 + d, 360 - d, 5, '#7cc0ff')}
      {labs([
        { at: toward(O, 0, 11), text: t(0), colour: '#fff' },
        { at: toward(O, 90, 9), text: t(1), colour: '#fff' },
        { at: toward(O, 180, 11), text: t(2), colour: '#fff' },
        { at: toward(O, 270, 9), text: t(3), colour: '#fff' },
      ])}
      <rect x={60} y={58} width={9} height={5} rx={1} fill="#e8423f" />
      <rect x={24} y={5} width={9} height={5} rx={1} fill="#3d7be0" />
    </svg>
  )
}

/** An ironing board: its crossed legs make vertically opposite angles, and each leg meets the floor on a straight line. */
export function IroningBoard({ cross = 70, labels = ['p', 'q', 'r', 's'], values }: { cross?: number; labels?: string[]; values?: string[] }) {
  const O: P = [50, 40]
  const h = cross / 2
  const t = (i: number) => values?.[i] ?? labels[i]
  const L = 26
  const tl = toward(O, 90 + h, L)
  const tr = toward(O, 90 - h, L)
  const bl = toward(O, 270 - h, L)
  const br = toward(O, 270 + h, L)
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#f1ece2" />
      <rect x={0} y={bl[1]} width={100} height={70 - bl[1]} fill="#d9cbb3" />
      <path d={`M 14 ${tl[1] - 3} L 84 ${tl[1] - 3} Q 92 ${tl[1] - 1} 84 ${tl[1] + 1} L 14 ${tl[1] + 1} Z`} fill="#7fb2e5" stroke="#2f5f8f" strokeWidth={0.6} />
      <line x1={tl[0]} y1={tl[1]} x2={br[0]} y2={br[1]} stroke="#9aa3b5" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={tr[0]} y1={tr[1]} x2={bl[0]} y2={bl[1]} stroke="#9aa3b5" strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={O[0]} cy={O[1]} r={1.4} fill="#5a6274" />
      {arc(O, 90 - h, 90 + h, 6)}
      {arc(O, 90 + h, 270 - h, 5, '#1f6fd0')}
      {arc(O, 270 - h, 270 + h, 6)}
      {arc(O, 270 + h, 450 - h, 5, '#1f6fd0')}
      {labs([
        { at: toward(O, 90, 9.5), text: t(0) },
        { at: toward(O, 180, 8.5), text: t(1), colour: '#1f4f8f' },
        { at: toward(O, 270, 9.5), text: t(2) },
        { at: toward(O, 0, 8.5), text: t(3), colour: '#1f4f8f' },
      ])}
    </svg>
  )
}

/** A small sailboat with a triangular sail, its base and height marked. */
export function SailBoat({ base = '3 m', height = '7 m' }: { base?: string; height?: string }) {
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <defs>
        <linearGradient id="a5sea" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#bfe3f7" />
          <stop offset="1" stopColor="#5aa6d6" />
        </linearGradient>
      </defs>
      <rect width={100} height={70} fill="#e6f4fc" />
      <rect y={52} width={100} height={18} fill="url(#a5sea)" />
      <path d="M 26 52 L 74 52 L 66 60 L 32 60 Z" fill="#8a5a33" stroke="#4d321c" strokeWidth={0.7} />
      <line x1={50} y1={8} x2={50} y2={52} stroke="#4d321c" strokeWidth={1.4} />
      <polygon points="51,9 51,48 71,48" fill="#fffaf0" stroke="#6b7285" strokeWidth={0.6} />
      <polygon points="49,12 49,48 33,48" fill="#ffe08a" stroke="#6b7285" strokeWidth={0.6} />
      <line x1={51} y1={50.5} x2={71} y2={50.5} stroke="#e8423f" strokeWidth={0.6} />
      <text x={61} y={55.5} fontSize={3.4} fontWeight={800} fill="#c0302c" textAnchor="middle" className="a5-art-lab">
        {base}
      </text>
      <line x1={75} y1={9} x2={75} y2={48} stroke="#1f6fd0" strokeWidth={0.6} strokeDasharray="1.4 1" />
      <text x={78} y={29} fontSize={3.4} fontWeight={800} fill="#1f4f8f" className="a5-art-lab">
        {height}
      </text>
      <path d="M 6 56 q 4 -2 8 0 t 8 0 M 80 62 q 4 -2 8 0 t 8 0" fill="none" stroke="#fff" strokeWidth={0.7} />
    </svg>
  )
}

/** Clothes hangers: an isosceles, obtuse-angled triangle with the base angles marked. */
export function Hanger({ base = 30, label }: { base?: number; label?: string }) {
  const W = 70
  const h = (W / 2) * Math.tan((base * Math.PI) / 180)
  const L: P = [15, 50]
  const R: P = [85, 50]
  const T: P = [50, 50 - h]
  return (
    <svg className="a5-art" viewBox="0 0 100 62">
      <rect width={100} height={62} fill="#f5f0ff" />
      <path d={`M ${T[0]} ${T[1]} q 0 -6 4 -8 q 4 -2 4 -6 q 0 -4 -4 -4 q -4 0 -4 3`} fill="none" stroke="#6b7285" strokeWidth={1.3} strokeLinecap="round" />
      <polygon points={`${L.join(',')} ${T.join(',')} ${R.join(',')}`} fill="none" stroke="#8b5a2b" strokeWidth={2.6} strokeLinejoin="round" />
      <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke="#8b5a2b" strokeWidth={1.6} />
      {arc(L, 0, base, 8)}
      {arc(R, 180 - base, 180, 8)}
      <text x={L[0] + 13} y={L[1] - 2.5} fontSize={3.4} fontWeight={800} fill="#c0302c" className="a5-art-lab">
        {base}°
      </text>
      <text x={R[0] - 18} y={R[1] - 2.5} fontSize={3.4} fontWeight={800} fill="#c0302c" className="a5-art-lab">
        {label ?? `${base}°`}
      </text>
    </svg>
  )
}

/** The front of a house: the roof's gable is an isosceles triangle. */
export function Gable({ apex = '?', base = '35°', width = '8 m', height = '3 m' }: { apex?: string; base?: string; width?: string; height?: string }) {
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#e9f3e6" />
      <rect y={62} width={100} height={8} fill="#a6cf87" />
      <rect x={22} y={34} width={56} height={28} fill="#fff4dc" stroke="#6b4a24" strokeWidth={0.8} />
      <rect x={44} y={46} width={11} height={16} fill="#9b6a3a" />
      <rect x={28} y={40} width={10} height={9} fill="#bfe3f7" stroke="#6b4a24" strokeWidth={0.6} />
      <rect x={62} y={40} width={10} height={9} fill="#bfe3f7" stroke="#6b4a24" strokeWidth={0.6} />
      <polygon points="16,34 50,10 84,34" fill="#d25a3c" stroke="#7a2f1d" strokeWidth={0.9} strokeLinejoin="round" />
      {[...Array(6)].map((_, i) => (
        <line key={i} x1={20 + i * 2.6} y1={31.2 - i * 1.8} x2={80 - i * 2.6} y2={31.2 - i * 1.8} stroke="#b04a30" strokeWidth={0.4} />
      ))}
      <line x1={50} y1={10} x2={50} y2={34} stroke="#fff" strokeWidth={0.6} strokeDasharray="1.4 1" />
      {arc([16, 34], 0, 35, 7, '#fff')}
      {arc([84, 34], 145, 180, 7, '#fff')}
      {arc([50, 10], 215, 325, 5, '#fff')}
      <text x={26} y={32} fontSize={3.2} fontWeight={800} fill="#fff" className="a5-art-lab">
        {base}
      </text>
      <text x={50} y={20} fontSize={3.2} fontWeight={800} fill="#fff" textAnchor="middle" className="a5-art-lab">
        {apex}
      </text>
      <text x={50} y={68} fontSize={3.2} fontWeight={800} fill="#1f4f8f" textAnchor="middle" className="a5-art-lab">
        {width}
      </text>
      <text x={53} y={28} fontSize={3} fontWeight={800} fill="#fff" className="a5-art-lab">
        {height}
      </text>
    </svg>
  )
}

/** A kite made of four right-angled triangles. */
export function Kite() {
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#dff1fb" />
      <polygon points="50,4 66,22 50,60 34,22" fill="#ff7a59" stroke={INK} strokeWidth={0.8} />
      <polygon points="50,4 66,22 50,22" fill="#ffd23f" />
      <polygon points="50,22 34,22 50,60" fill="#ffd23f" />
      <line x1={50} y1={4} x2={50} y2={60} stroke={INK} strokeWidth={0.6} />
      <line x1={34} y1={22} x2={66} y2={22} stroke={INK} strokeWidth={0.6} />
      <polyline points="50,19 53,19 53,22" fill="none" stroke={INK} strokeWidth={0.5} />
      <path d="M 50 60 q 6 4 0 7 q -6 3 2 6" fill="none" stroke="#6b7285" strokeWidth={0.6} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${48 + i * 2} ${63 + i * 2.5} l 2 -1 l 0 2 Z`} fill="#3d7be0" />
      ))}
    </svg>
  )
}

/** A staircase railing: the bars between the handrail and the stair edge make parallelograms. */
export function Railing({ slope = 35, labels }: { slope?: number; labels?: { obtuse?: string; acute?: string } }) {
  const t = Math.tan((slope * Math.PI) / 180)
  const x0 = 12
  const y0 = 60
  const steps = 6
  const run = 12
  const y = (x: number) => y0 - (x - x0) * t
  const posts = [...Array(steps)].map((_, i) => x0 + 6 + i * run)
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#f3efe8" />
      {[...Array(steps)].map((_, i) => {
        const x = x0 + i * run
        return <path key={i} d={`M ${x} ${y(x)} L ${x} ${y(x + run)} L ${x + run} ${y(x + run)}`} fill="none" stroke="#9b8466" strokeWidth={1.2} />
      })}
      <polygon points={`${x0},70 ${x0},${y0} ${x0 + steps * run},${y(x0 + steps * run)} ${x0 + steps * run},70`} fill="#e2d6c2" opacity={0.6} />
      <line x1={x0} y1={y(x0) - 22} x2={x0 + steps * run} y2={y(x0 + steps * run) - 22} stroke="#5a3d22" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x0} y1={y(x0) - 3} x2={x0 + steps * run} y2={y(x0 + steps * run) - 3} stroke="#5a6274" strokeWidth={1} />
      {posts.map((x) => (
        <line key={x} x1={x} y1={y(x) - 3} x2={x} y2={y(x) - 22} stroke="#5a6274" strokeWidth={1} />
      ))}
      <polygon points={`${posts[2]},${y(posts[2]) - 3} ${posts[3]},${y(posts[3]) - 3} ${posts[3]},${y(posts[3]) - 22} ${posts[2]},${y(posts[2]) - 22}`} fill="#ffd23f" fillOpacity={0.55} stroke="#e8423f" strokeWidth={0.8} />
      {labels?.obtuse && (
        <text x={posts[2] + 2.2} y={y(posts[2]) - 6} fontSize={3.1} fontWeight={800} fill="#c0302c" className="a5-art-lab">
          {labels.obtuse}
        </text>
      )}
      {labels?.acute && (
        <text x={posts[3] - 2.2} y={y(posts[3]) - 6.5} fontSize={3.1} fontWeight={800} fill="#c0302c" textAnchor="end" className="a5-art-lab">
          {labels.acute}
        </text>
      )}
    </svg>
  )
}

/** A truss bridge: its frame is made of trapeziums and triangles. */
export function TrussBridge() {
  const panels = 6
  const x0 = 8
  const w = 14
  return (
    <svg className="a5-art" viewBox="0 0 100 60">
      <rect width={100} height={60} fill="#e3f1fb" />
      <rect y={44} width={100} height={16} fill="#6fb2dd" />
      <rect x={0} y={36} width={100} height={3} fill="#7b7f8c" />
      <polygon points={`${x0},36 ${x0 + w},18 ${x0 + (panels - 1) * w},18 ${x0 + panels * w},36`} fill="none" stroke="#c0392b" strokeWidth={1.6} strokeLinejoin="round" />
      {[...Array(panels - 1)].map((_, k) => {
        const i = k + 1
        const left = i < panels / 2
        return (
          <g key={i} stroke="#c0392b" strokeWidth={1}>
            <line x1={x0 + i * w} y1={18} x2={x0 + i * w} y2={36} />
            {i < panels - 1 && <line x1={x0 + (left ? i : i + 1) * w} y1={18} x2={x0 + (left ? i + 1 : i) * w} y2={36} />}
          </g>
        )
      })}
      <polygon points={`${x0},36 ${x0 + w},18 ${x0 + 2 * w},18 ${x0 + 2 * w},36`} fill="#ffd23f" fillOpacity={0.45} />
      <rect x={20} y={39} width={4} height={10} fill="#8d8f99" />
      <rect x={76} y={39} width={4} height={10} fill="#8d8f99" />
    </svg>
  )
}

/** A give-way road sign: an equilateral triangle. */
export function GiveWay({ size = 8 }: { size?: number }) {
  return (
    <svg className="a5-art is-small" viewBox="0 0 60 60" style={{ width: `${size}em` }}>
      <polygon points="30,52 6,10 54,10" fill="#fff" stroke="#d62828" strokeWidth={5} strokeLinejoin="round" />
      <text x={30} y={24} fontSize={6.5} fontWeight={900} textAnchor="middle" fill={INK}>
        GIVE
      </text>
      <text x={30} y={31} fontSize={6.5} fontWeight={900} textAnchor="middle" fill={INK}>
        WAY
      </text>
      <rect x={28} y={52} width={4} height={8} fill="#8b93a6" />
    </svg>
  )
}

/** A wind turbine: three equal blades at a point. */
export function Turbine() {
  const O: P = [50, 26]
  return (
    <svg className="a5-art" viewBox="0 0 100 70">
      <rect width={100} height={70} fill="#dff1fb" />
      <rect y={60} width={100} height={10} fill="#a6cf87" />
      <polygon points="48,28 52,28 53.5,62 46.5,62" fill="#f4f6fa" stroke="#9aa3b5" strokeWidth={0.5} />
      {[90, 210, 330].map((d) => {
        const tip = toward(O, d, 22)
        const s1 = toward(O, d + 6, 4)
        const s2 = toward(O, d - 6, 4)
        return <polygon key={d} points={`${s1.join(',')} ${tip.join(',')} ${s2.join(',')}`} fill="#fff" stroke="#9aa3b5" strokeWidth={0.6} />
      })}
      <circle cx={O[0]} cy={O[1]} r={2.4} fill="#e1e6ee" stroke="#9aa3b5" strokeWidth={0.5} />
      {arc(O, 90, 210, 7)}
      <text x={toward(O, 150, 11)[0]} y={toward(O, 150, 11)[1]} fontSize={3.4} fontWeight={800} fill="#c0302c" textAnchor="middle" className="a5-art-lab">
        ?
      </text>
    </svg>
  )
}
