const TransactionList = ({ transactions, role, onDeleteTransaction }) => {
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Transactions</h2>
                    <p className="mt-1 text-sm text-gray-500">
                        View and manage all recorded entries.
                    </p>
                </div>

                <span className="self-start rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                    {transactions.length} record(s)
                </span>
            </div>

            {transactions.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                    <h3 className="text-base font-semibold text-gray-700">
                        No transactions found
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                        Try changing filters or add a new transaction to see data here.
                    </p>
                </div>
            ) : (
                <div className="mt-6 overflow-x-auto">
                    <table className="min-w-full border-separate border-spacing-y-2">
                        <thead>
                            <tr className="text-left text-sm text-gray-500">
                                <th className="px-4 py-3 font-medium">Title</th>
                                <th className="px-4 py-3 font-medium">Amount</th>
                                <th className="px-4 py-3 font-medium">Category</th>
                                <th className="px-4 py-3 font-medium">Type</th>
                                <th className="px-4 py-3 font-medium">Date</th>
                                {role === "admin" && (
                                    <th className="px-4 py-3 font-medium">Action</th>
                                )}
                            </tr>
                        </thead>

                        <tbody>
                            {transactions.map((transaction) => (
                                <tr
                                    key={transaction.id}
                                    className="rounded-2xl bg-gray-50 text-sm text-gray-700"
                                >
                                    <td className="rounded-l-2xl px-4 py-4 font-medium text-gray-900">
                                        {transaction.title}
                                    </td>
                                    <td className="px-4 py-4">
                                        <span>
                                            {transaction.type === "expense" ? "- " : "+ "}
                                            ₹ {transaction.amount.toLocaleString()}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">{transaction.category}</td>
                                    <td className="px-4 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${transaction.type === "income"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {transaction.type}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">{formatDate(transaction.date)}</td>

                                    {role === "admin" && (
                                        <td className="rounded-r-2xl px-4 py-4">
                                            <button
                                                onClick={() => onDeleteTransaction(transaction.id)}
                                                className="rounded-xl bg-red-500 px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default TransactionList;