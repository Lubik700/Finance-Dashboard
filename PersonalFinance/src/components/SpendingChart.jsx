export default function SpendingChart({ expenseByCategory }) {
  const categories = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1])
  const maxValue = categories[0]?.[1] ?? 0

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-900">
        Spending by Category
      </h2>

      {categories.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">
          Add an expense to see chart data.
        </p>
      ) : (
        <div className="mt-5 grid gap-4">
          {categories.map(([category, amount]) => {
            const width = maxValue > 0 ? (amount / maxValue) * 100 : 0

            return (
              <div key={category}>
                <div className="mb-1 flex items-center justify-between text-sm text-slate-700">
                  <span>{category}</span>
                  <span className="font-semibold">${amount.toFixed(2)}</span>
                </div>

                <div className="h-3 rounded-full bg-slate-200">
                  <div
                    className="h-3 rounded-full bg-blue-500 transition-all"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
