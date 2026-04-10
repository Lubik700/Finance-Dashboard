export default function TransactionsList({ transactions }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-semibold text-slate-900">Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No transactions yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {transactions.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
            >
              <div>
                <p className="font-medium text-slate-800">{item.category}</p>
                <p className="text-xs text-slate-500">{item.date}</p>
              </div>

              <div className="text-right">
                <p
                  className={`font-semibold ${
                    item.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {item.type === 'income' ? '+' : '-'}${item.amount.toFixed(2)}
                </p>
                <p className="text-xs uppercase text-slate-500">{item.type}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
