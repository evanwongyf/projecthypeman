import { useState } from 'react'
import type { Expense, FinanceBook, Income, Subscription } from '../../lib/finance/model'
import type { Charge } from '../../lib/finance/stats'
import { BudgetModal, ExpenseModal, IncomeModal, SubscriptionModal } from './forms'

type Editing = { kind: 'expense'; expense?: Expense; day?: string } | { kind: 'subscription'; sub?: Subscription } | { kind: 'income'; income?: Income } | { kind: 'budget' }

/** The dialogs the finance pages share; render `dialog` and call the rest to open one. */
export function useEditors(book: FinanceBook | null, today: string) {
  const [editing, setEditing] = useState<Editing | null>(null)
  const onClose = () => setEditing(null)
  const dialog =
    !book || !editing ? null : editing.kind === 'expense' ? (
      <ExpenseModal book={book} expense={editing.expense} day={editing.day ?? today} onClose={onClose} />
    ) : editing.kind === 'subscription' ? (
      <SubscriptionModal book={book} sub={editing.sub} today={today} onClose={onClose} />
    ) : editing.kind === 'income' ? (
      <IncomeModal book={book} income={editing.income} today={today} onClose={onClose} />
    ) : (
      <BudgetModal budget={book.settings.budget} onClose={onClose} />
    )
  return {
    dialog,
    addExpense: (day?: string) => setEditing({ kind: 'expense', day }),
    addSubscription: () => setEditing({ kind: 'subscription' }),
    addIncome: () => setEditing({ kind: 'income' }),
    editSubscription: (sub: Subscription) => setEditing({ kind: 'subscription', sub }),
    editBudget: () => setEditing({ kind: 'budget' }),
    editCharge: (c: Charge) => setEditing(c.income ? { kind: 'income', income: c.income } : c.subscription ? { kind: 'subscription', sub: c.subscription } : { kind: 'expense', expense: c.expense }),
  }
}
