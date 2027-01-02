import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { CATEGORIES, COMPANY_KINDS, CYCLES, DEFAULT_CATEGORY, SOURCES, categoriesFor, companyKindOf, isCategoryId, isSourceId, nextCharge, type CategoryId, type Company, type CompanyKind, type CycleId, type Expense, type FinanceBook, type Income, type SourceId, type Subscription } from '../../lib/finance/model'
import { money, moneyInput, parseMoney } from '../../lib/finance/stats'
import { finance, shrinkLogo } from '../../lib/finance/store'
import { Field, FieldGroup } from '../Field'
import { IconTrash, IconUpload } from '../Icons'
import { Modal } from '../Modal'
import { Select } from '../Select'
import { CompanyInput } from './CompanyInput'
import { CompanyLogo } from './CompanyLogo'

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c.id, label: c.label }))
const AMOUNT = 'Enter an amount, such as 12.50.'

/** The shared shell: a dialog whose form saves, can delete, and says what went wrong. */
function FormModal({ title, save, saveLabel, onClose, onDelete, deleteNote, extra, children }: { title: string; save: () => Promise<unknown>; saveLabel: string; onClose: () => void; onDelete?: () => Promise<unknown>; deleteNote?: string; extra?: ReactNode; children: ReactNode }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sure, setSure] = useState(false)
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true)
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!busy) void run(save)
  }
  return (
    <Modal eyebrow="Finance" title={title} onClose={onClose}>
      <form onSubmit={submit} className="grid gap-4" data-no-draft="" noValidate>
        {children}
        {error && (
          <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
        {sure && onDelete ? (
          <div className="border-t pt-4 hairline">
            <p className="text-sm">{deleteNote}</p>
            <div className="mt-3 flex justify-end gap-2">
              <button type="button" className="btn btn-ghost" onClick={() => setSure(false)}>
                Keep it
              </button>
              <button type="button" className="btn btn-delete" disabled={busy} onClick={() => void run(async () => (await onDelete(), onClose()))}>
                <IconTrash />
                Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t pt-4 hairline">
            {onDelete && (
              <button type="button" className="btn btn-ghost mr-auto" onClick={() => setSure(true)}>
                <IconTrash />
                Delete
              </button>
            )}
            {extra}
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Saving…' : saveLabel}
            </button>
          </div>
        )}
      </form>
    </Modal>
  )
}

function MoneyField({ label, value, onChange, autoFocus }: { label: string; value: string; onChange: (v: string) => void; autoFocus?: boolean }) {
  return (
    <Field label={label} required>
      <div className="fin-money">
        <span aria-hidden="true">$</span>
        <input className="field" inputMode="decimal" autoComplete="off" placeholder="0.00" autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </Field>
  )
}

const centsOf = (text: string) => {
  const c = parseMoney(text)
  if (c === null) throw new Error(AMOUNT)
  return c
}

const nameOf = (book: FinanceBook, id: string | null) => book.companies.find((c) => c.id === id)?.name ?? ''

/** When an amount that repeats is changed: does that start from a date, or was it always so? */
function usePriceChange(old: Pick<Income, 'cycle' | 'startsOn' | 'endsOn' | 'prices'> | undefined, amount: string, today: string, word: 'price' | 'amount') {
  const last = old?.cycle ? old.prices[old.prices.length - 1]?.amount : undefined
  const coming = old?.cycle ? nextCharge(old, today) : null
  const [rise, setRise] = useState(!!coming)
  const [from, setFrom] = useState(coming ?? today)
  const cents = parseMoney(amount)
  const changed = last !== undefined && cents !== null && cents !== last
  return {
    priceFrom: changed && rise ? from : undefined,
    question: changed && (
      <fieldset className="panel grid gap-2 p-3 text-sm">
        <legend className="label px-1">
          The {word} changed from {money(last)}
        </legend>
        <label className="flex items-center gap-2">
          <input type="radio" name="rise" checked={rise} onChange={() => setRise(true)} />
          New {word} from
          <input type="date" className="field !w-auto !py-1" aria-label={`New ${word} from`} value={from} onFocus={() => setRise(true)} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="rise" checked={!rise} onChange={() => setRise(false)} />
          {word === 'price' ? 'It always cost this, so correct past charges' : 'It was always this, so correct past payments'}
        </label>
      </fieldset>
    ),
  }
}

function useStopped(endsOn: string | null | undefined, today: string) {
  const [stopped, setStopped] = useState(!!endsOn)
  const [last, setLast] = useState(endsOn ?? today)
  return {
    endsOn: stopped ? last : null,
    field: (
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={stopped} onChange={(e) => setStopped(e.target.checked)} />
          It has stopped
        </label>
        {stopped && (
          <label className="flex items-center gap-2">
            Last day
            <input type="date" className="field !w-auto !py-1" value={last} onChange={(e) => setLast(e.target.value)} />
          </label>
        )}
      </div>
    ),
  }
}

export function ExpenseModal({ book, expense, day, onClose }: { book: FinanceBook; expense?: Expense; day: string; onClose: () => void }) {
  const [amount, setAmount] = useState(expense ? moneyInput(expense.amount) : '')
  const [company, setCompany] = useState(expense ? nameOf(book, expense.companyId) : '')
  const [category, setCategory] = useState<CategoryId>(expense?.category ?? 'food')
  const [date, setDate] = useState(expense?.date ?? day)
  const [note, setNote] = useState(expense?.note ?? '')
  const [again, setAgain] = useState(false)
  const [added, setAdded] = useState('')
  const [round, setRound] = useState(0)

  async function save() {
    const cents = centsOf(amount)
    await finance.saveExpense(expense?.id ?? null, { amount: cents, companyName: company, category, date, note })
    if (!again) return onClose()
    setAdded(`Added ${money(cents)}${company ? ` at ${company.trim()}` : ''}.`)
    setAmount('')
    setCompany('')
    setNote('')
    setRound((n) => n + 1)
  }

  return (
    <FormModal
      title={expense ? 'Edit expense' : 'Add an expense'}
      save={save}
      saveLabel={expense ? 'Save changes' : 'Add expense'}
      onClose={onClose}
      onDelete={expense && (() => finance.remove('expenses', expense.id))}
      deleteNote="Delete this expense? It will be taken out of every total."
      extra={
        !expense && (
          <label className="mr-auto flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={again} onChange={(e) => setAgain(e.target.checked)} />
            Add another after this
          </label>
        )
      }
    >
      <div key={round} className="grid gap-4 sm:grid-cols-2">
        <MoneyField label="Amount" value={amount} onChange={setAmount} autoFocus />
        <Field label="Date" required>
          <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
      </div>
      <Field label="Company">
        <CompanyInput
          value={company}
          onChange={setCompany}
          companies={book.companies}
          onPick={(c) => {
            setCompany(c.name)
            if (!expense && isCategoryId(c.category)) setCategory(c.category)
          }}
        />
      </Field>
      <Field label="Category">
        <Select value={category} onChange={(v) => setCategory(v as CategoryId)} options={CATEGORY_OPTIONS} ariaLabel="Category" />
      </Field>
      <Field label="Note" hint="optional with a company">
        <input className="field" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Lunch with the team" />
      </Field>
      <p className="text-sm empty:hidden" role="status" style={{ color: 'var(--collected)' }}>
        {added}
      </p>
    </FormModal>
  )
}

export function SubscriptionModal({ book, sub, today, onClose }: { book: FinanceBook; sub?: Subscription; today: string; onClose: () => void }) {
  const last = sub?.prices[sub.prices.length - 1]?.amount
  const [amount, setAmount] = useState(last ? moneyInput(last) : '')
  const [company, setCompany] = useState(sub ? nameOf(book, sub.companyId) : '')
  const [name, setName] = useState(sub?.name ?? '')
  const [category, setCategory] = useState<CategoryId>(sub?.category ?? 'entertainment')
  const [cycle, setCycle] = useState<CycleId>(sub?.cycle ?? 'monthly')
  const [startsOn, setStartsOn] = useState(sub?.startsOn ?? today)
  const stop = useStopped(sub?.endsOn, today)
  const price = usePriceChange(sub, amount, today, 'price')

  async function save() {
    await finance.saveSubscription(sub?.id ?? null, {
      amount: centsOf(amount),
      companyName: company,
      name,
      category,
      cycle,
      startsOn,
      endsOn: stop.endsOn,
      priceFrom: price.priceFrom,
    })
    onClose()
  }

  return (
    <FormModal
      title={sub ? 'Edit subscription' : 'Add a subscription'}
      save={save}
      saveLabel={sub ? 'Save changes' : 'Add subscription'}
      onClose={onClose}
      onDelete={sub && (() => finance.remove('subscriptions', sub.id))}
      deleteNote="Delete this subscription and every past charge it made? If you have only cancelled it, tick “It has stopped” instead and your history stays."
    >
      <Field label="Paid to" required>
        <CompanyInput
          value={company}
          onChange={setCompany}
          companies={book.companies}
          autoFocus={!sub}
          onPick={(c) => {
            setCompany(c.name)
            if (!sub && isCategoryId(c.category)) setCategory(c.category)
          }}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <MoneyField label="Price each time" value={amount} onChange={setAmount} />
        <Field label="How often">
          <Select value={cycle} onChange={(v) => setCycle(v as CycleId)} options={CYCLES.map((c) => ({ value: c.id, label: c.label }))} ariaLabel="How often" />
        </Field>
      </div>
      {price.question}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First charge" required>
          <input type="date" className="field" value={startsOn} onChange={(e) => setStartsOn(e.target.value)} />
        </Field>
        <Field label="Category">
          <Select value={category} onChange={(v) => setCategory(v as CategoryId)} options={CATEGORY_OPTIONS} ariaLabel="Category" />
        </Field>
      </div>
      <p className="-mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
        Every charge since the first one is counted for you, so use the real date if you know it.
      </p>
      <Field label="Plan" hint="optional">
        <input className="field" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder="Family plan" />
      </Field>
      {stop.field}
    </FormModal>
  )
}

export function IncomeModal({ book, income, today, onClose }: { book: FinanceBook; income?: Income; today: string; onClose: () => void }) {
  const last = income?.prices[income.prices.length - 1]?.amount
  const [amount, setAmount] = useState(last ? moneyInput(last) : '')
  const [company, setCompany] = useState(income ? nameOf(book, income.companyId) : '')
  const [source, setSource] = useState<SourceId>(income?.source ?? 'salary')
  /** Until it is chosen, pay is taken to repeat and everything else to happen once. */
  const [chosen, setChosen] = useState<CycleId | null | undefined>(income?.cycle)
  const cycle = chosen === undefined ? (source === 'salary' ? 'monthly' : null) : chosen
  const [startsOn, setStartsOn] = useState(income?.startsOn ?? today)
  const [note, setNote] = useState(income?.note ?? '')
  const stop = useStopped(income?.endsOn, today)
  const price = usePriceChange(cycle ? income : undefined, amount, today, 'amount')

  async function save() {
    await finance.saveIncome(income?.id ?? null, { amount: centsOf(amount), companyName: company, source, cycle, startsOn, endsOn: cycle ? stop.endsOn : null, note, priceFrom: cycle ? price.priceFrom : undefined })
    onClose()
  }

  return (
    <FormModal
      title={income ? 'Edit income' : 'Add income'}
      save={save}
      saveLabel={income ? 'Save changes' : 'Add income'}
      onClose={onClose}
      onDelete={income && (() => finance.remove('income', income.id))}
      deleteNote={income?.cycle ? 'Delete this income and every past payment of it? If it has only ended, tick “It has stopped” instead and your history stays.' : 'Delete this income? It will be taken out of every total.'}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <MoneyField label={cycle ? 'Amount each time' : 'Amount'} value={amount} onChange={setAmount} autoFocus={!income} />
        <Field label="Type">
          <Select value={source} onChange={(v) => setSource(v as SourceId)} options={SOURCES.map((s) => ({ value: s.id, label: s.label }))} ariaLabel="Type" />
        </Field>
      </div>
      {cycle && price.question}
      <Field label="From" hint="optional">
        <CompanyInput
          value={company}
          onChange={setCompany}
          companies={book.companies}
          onPick={(c) => {
            setCompany(c.name)
            if (!income && isSourceId(c.category)) setSource(c.category)
          }}
          placeholder="Your employer, a client, a bank"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="How often">
          <Select value={cycle ?? 'once'} onChange={(v) => setChosen(v === 'once' ? null : (v as CycleId))} options={[{ value: 'once', label: 'Just once' }, ...CYCLES.map((c) => ({ value: c.id, label: c.label }))]} ariaLabel="How often" />
        </Field>
        <Field label={cycle ? 'First payment' : 'Date'} required>
          <input type="date" className="field" value={startsOn} onChange={(e) => setStartsOn(e.target.value)} />
        </Field>
      </div>
      {cycle && (
        <p className="-mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
          Every payment since the first one is counted for you, and future ones are added as they fall due.
        </p>
      )}
      <Field label="Note" hint="optional">
        <input className="field" maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Take-home pay" />
      </Field>
      {cycle && stop.field}
    </FormModal>
  )
}

/** A company's entry in the archive: its name, usual category and logo. */
export function CompanyModal({ company, kind: startKind = 'expense', summary, onClose }: { company?: Company; kind?: CompanyKind; summary?: ReactNode; onClose: () => void }) {
  const [name, setName] = useState(company?.name ?? '')
  const [kind, setKind] = useState<CompanyKind>(company ? companyKindOf(company) : startKind)
  const [category, setCategory] = useState<CategoryId | SourceId>(company?.category ?? DEFAULT_CATEGORY[startKind])
  /** A picture chosen but not saved yet; null means the saved one is to be removed. */
  const [logo, setLogo] = useState<Blob | null | undefined>(undefined)
  const [preview, setPreview] = useState<string | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const [over, setOver] = useState(false)

  useEffect(() => {
    if (!logo) return setPreview(null)
    const url = URL.createObjectURL(logo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [logo])

  async function take(file: Blob | null | undefined) {
    if (!file) return
    setProblem(null)
    try {
      setLogo(await shrinkLogo(file))
    } catch (e) {
      setProblem((e as Error).message)
    }
  }

  // A logo copied from a website can be pasted straight in.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'))
      if (!file) return
      e.preventDefault()
      void take(file)
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [])

  async function save() {
    const book = await finance.saveCompany(company?.id ?? null, { name, kind, category })
    const saved = company ?? book.companies[book.companies.length - 1]
    if (logo) await finance.saveLogo(saved.id, logo)
    else if (logo === null && company?.logoAt) await finance.removeLogo(saved.id)
    onClose()
  }

  const has = preview || (logo === undefined && company?.logoAt)
  return (
    <FormModal
      title={company?.name ?? 'Add a company'}
      save={save}
      saveLabel={company ? 'Save changes' : 'Add company'}
      onClose={onClose}
      onDelete={company && (() => finance.remove('companies', company.id))}
      deleteNote="Delete this company and its logo? What you spent or earned there stays in your totals, with the name kept as a note."
    >
      {summary}
      <div>
        <p className="label mb-1.5">Logo</p>
        <label
          className="fin-drop"
          data-over={over}
          onDragOver={(e) => (e.preventDefault(), setOver(true))}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setOver(false)
            void take(e.dataTransfer.files[0])
          }}
        >
          {preview ? (
            <span className="fin-logo" data-image="true" style={{ width: 72, height: 72 }}>
              <img src={preview} alt="New logo" />
            </span>
          ) : (
            <CompanyLogo company={logo === null ? null : company} name={name} size={72} />
          )}
          <span className="text-sm leading-relaxed">
            <span className="flex items-center gap-2 font-medium">
              <IconUpload />
              {has ? 'Replace the logo' : 'Choose a picture'}
            </span>
            <span style={{ color: 'var(--ink-soft)' }}>or drop one here, or copy an image and paste it</span>
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              void take(e.target.files?.[0])
              e.target.value = ''
            }}
          />
        </label>
        {has && (
          <button type="button" className="mt-2 cursor-pointer text-xs underline underline-offset-4" onClick={() => setLogo(company?.logoAt ? null : undefined)}>
            Remove logo
          </button>
        )}
        {problem && (
          <p className="mt-2 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {problem}
          </p>
        )}
      </div>
      <Field label="Name" required>
        <input className="field" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} autoFocus={!company} />
      </Field>
      <FieldGroup label="Which part of the archive" hint={COMPANY_KINDS.find((k) => k.id === kind)!.blurb}>
        <div className="seg seg-field">
          {COMPANY_KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              className={kind === k.id ? 'on' : ''}
              onClick={() => {
                setKind(k.id)
                // Keep a category that still fits the new kind; otherwise start from its usual one.
                setCategory((c) => (categoriesFor(k.id).some((x) => x.id === c) ? c : DEFAULT_CATEGORY[k.id]))
              }}
            >
              {k.label}
            </button>
          ))}
        </div>
      </FieldGroup>
      <Field label={kind === 'income' ? 'Usual source' : 'Usual category'} hint={kind === 'income' ? 'filled in for you when you add income' : 'filled in for you when you add an expense'}>
        <Select value={category} onChange={(v) => setCategory(v as CategoryId | SourceId)} options={categoriesFor(kind).map((c) => ({ value: c.id, label: c.label }))} ariaLabel={kind === 'income' ? 'Usual source' : 'Usual category'} />
      </Field>
    </FormModal>
  )
}

export function BudgetModal({ budget, onClose }: { budget: number | null; onClose: () => void }) {
  const [amount, setAmount] = useState(budget ? moneyInput(budget) : '')
  return (
    <FormModal
      title="Monthly budget"
      saveLabel="Save budget"
      save={async () => (await finance.setBudget(centsOf(amount)), onClose())}
      onClose={onClose}
      extra={
        budget && (
          <button type="button" className="btn btn-ghost mr-auto" onClick={() => void finance.setBudget(null).then(onClose, () => {})}>
            Remove budget
          </button>
        )
      }
    >
      <MoneyField label="To spend each month, subscriptions included" value={amount} onChange={setAmount} autoFocus />
    </FormModal>
  )
}

