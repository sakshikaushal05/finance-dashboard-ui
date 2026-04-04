const Filters = ({
  filterType,
  setFilterType,
  filterCategory,
  setFilterCategory,
  sortBy,
  setSortBy,
  categories,
  onResetFilters,
}) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Filters & Sorting</h2>
          <p className="mt-1 text-sm text-gray-500">
            Narrow down transactions and organize them quickly.
          </p>
        </div>

        <button
          onClick={onResetFilters}
          className="rounded-2xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Reset Filters
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        >
          <option value="latest">Sort by Latest</option>
          <option value="oldest">Sort by Oldest</option>
          <option value="amount-high">Amount: High to Low</option>
          <option value="amount-low">Amount: Low to High</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;