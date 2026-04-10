import { useEffect, useMemo, useState } from 'react'
import { TransactionsContext } from './transactionsContextObject'

const seedTransactions = [
  {
    id: crypto.randomUUID(),
    amount: 3200,
    type: 'income',
    category: 'Salary',
    date: '2026-04-01',
  },
  {
    id: crypto.randomUUID(),
    amount: 120,
    type: 'expense',
    category: 'Groceries',
    date: '2026-04-03',
  },
  {
    id: crypto.randomUUID(),
    amount: 70,
    type: 'expense',
    category: 'Transport',
    date: '2026-04-04',
  },
]

export function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState(seedTransactions)

  function addTransaction(transactionData) {
    setTransactions((current) => [
      {
        ...transactionData,
        id: crypto.randomUUID(),
      },
      ...current,
    ])
  }

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0)

    const totalExpenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0)

    const expenseByCategory = transactions
      .filter((item) => item.type === 'expense')
      .reduce((result, item) => {
        return {
          ...result,
          [item.category]: (result[item.category] ?? 0) + item.amount,
        }
      }, {})

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      expenseByCategory,
    }
  }, [transactions])

  // Side effect based on derived calculations.
  useEffect(() => {
    document.title = `Balance: $${summary.balance.toFixed(2)}`
  }, [summary.balance])

  const value = useMemo(() => ({ transactions, addTransaction, summary }), [
    transactions,
    summary,
  ])

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  )
}
