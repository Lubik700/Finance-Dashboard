import AddTransactionForm from './components/AddTransactionForm'
import SpendingChart from './components/SpendingChart'
import SummaryBar from './components/SummaryBar'
import TransactionsList from './components/TransactionsList'
import { useTransactions } from './context/useTransactions'

function App() {
  const { transactions, summary } = useTransactions()

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Personal Finance Dashboard
        </h1>
        <p className="mt-2 text-slate-600">
          Log transactions, monitor totals, and visualize spending trends.
        </p>
      </header>

      <SummaryBar summary={summary} />

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <AddTransactionForm />
        <SpendingChart expenseByCategory={summary.expenseByCategory} />
      </section>

      <section className="mt-6">
        <TransactionsList transactions={transactions} />
      </section>
    </main>
  )
}

export default App
