import { useState } from 'react'
import { useTransactions } from '../context/useTransactions'

const initialForm = {
  amount: '',
  type: 'expense',
  category: '',
  date: '',
}

export default function AddTransactionForm() {
  const { addTransaction } = useTransactions()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const amount = Number(form.amount)

    if (Number.isNaN(amount) || amount <= 0) {
      setError('Amount must be a positive number.')
      return
    }

    if (!form.category.trim()) {
      setError('Category is required.')
      return
    }

    if (!form.date) {
      setError('Date is required.')
      return
    }

    addTransaction({
      amount,
      type: form.type,
      category: form.category.trim(),
      date: form.date,
    })

    setError('')
    setForm(initialForm)
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-900">Add Transaction</h2>
      <p className="mt-1 text-sm text-slate-600">
        Track income and expenses by category.
      </p>

      <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Amount</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            name="amount"
            type="number"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g. 250"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-700">Type</span>
            <select
              className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-700">Date</span>
            <input
              className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Category</span>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            name="category"
            type="text"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Groceries, Salary"
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          Add Transaction
        </button>
      </form>
    </section>
  )
}
