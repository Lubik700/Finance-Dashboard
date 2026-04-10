export default function SummaryBar({ summary }) {
  return (
    <section className="grid gap-3 sm:grid-cols-3">
      <SummaryCard
        label="Total Income"
        value={summary.totalIncome}
        valueClassName="text-emerald-600"
      />
      <SummaryCard
        label="Total Expenses"
        value={summary.totalExpenses}
        valueClassName="text-rose-600"
      />
      <SummaryCard
        label="Remaining Balance"
        value={summary.balance}
        valueClassName={summary.balance >= 0 ? 'text-blue-600' : 'text-rose-600'}
      />
    </section>
  )
}

function SummaryCard({ label, value, valueClassName }) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${valueClassName}`}>
        ${value.toFixed(2)}
      </p>
    </article>
  )
}
