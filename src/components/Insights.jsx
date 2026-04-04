const Insights = ({ highestExpenseCategory, summary, stats }) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-gray-900">Financial Insights</h2>
        <p className="mt-1 text-sm text-gray-500">
          Quick highlights from your current transaction data.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-gray-50 p-4 ring-1 ring-gray-100">
          <p className="text-sm font-medium text-gray-500">
            Highest Spending Category
          </p>
          <h3 className="mt-2 text-lg font-semibold text-gray-900">
            {highestExpenseCategory
              ? `${highestExpenseCategory.category} (₹ ${highestExpenseCategory.amount.toLocaleString()})`
              : "No expense data"}
          </h3>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-100">
          <p className="text-sm font-medium text-gray-500">Income vs Expense</p>
          <h3 className="mt-2 text-lg font-semibold text-gray-900">
            ₹ {summary.income.toLocaleString()} vs ₹{" "}
            {summary.expenses.toLocaleString()}
          </h3>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-100">
          <p className="text-sm font-medium text-gray-500">Total Transactions</p>
          <h3 className="mt-2 text-lg font-semibold text-gray-900">
            {stats.totalTransactions}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Insights;