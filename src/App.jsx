import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import Filters from "./components/Filters";
import TransactionList from "./components/TransactionList";
import ExpenseChart from "./components/ExpenseChart";
import Insights from "./components/Insights";
import { initialTransactions } from "./data/mockData";
import {
  calculateSummary,
  getExpenseByCategory,
  getHighestExpenseCategory,
  getTransactionStats,
} from "./utils/helpers";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {
      return JSON.parse(savedTransactions);
    }

    return initialTransactions;
  });

  const [role, setRole] = useState("viewer");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const summary = useMemo(() => {
    return calculateSummary(transactions);
  }, [transactions]);

  const categories = useMemo(() => {
    return [...new Set(transactions.map((item) => item.category))];
  }, [transactions]);

  const filteredAndSortedTransactions = useMemo(() => {
    let updatedTransactions = [...transactions];

    if (filterType !== "all") {
      updatedTransactions = updatedTransactions.filter(
        (item) => item.type === filterType
      );
    }

    if (filterCategory !== "all") {
      updatedTransactions = updatedTransactions.filter(
        (item) => item.category === filterCategory
      );
    }

    if (sortBy === "latest") {
      updatedTransactions.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    } else if (sortBy === "oldest") {
      updatedTransactions.sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      );
    } else if (sortBy === "amount-high") {
      updatedTransactions.sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "amount-low") {
      updatedTransactions.sort((a, b) => a.amount - b.amount);
    }

    return updatedTransactions;
  }, [transactions, filterType, filterCategory, sortBy]);

  const expenseChartData = useMemo(() => {
    return getExpenseByCategory(transactions);
  }, [transactions]);

  const highestExpenseCategory = useMemo(() => {
    return getHighestExpenseCategory(transactions);
  }, [transactions]);

  const stats = useMemo(() => {
    return getTransactionStats(transactions);
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetFilters = () => {
    setFilterType("all");
    setFilterCategory("all");
    setSortBy("latest");
  };

  const handleClearAllTransactions = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all transactions?"
    );

    if (confirmed) {
      setTransactions([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header role={role} setRole={setRole} />

        <SummaryCards summary={summary} />

        <div className="grid gap-6 xl:grid-cols-2">
          <ExpenseChart data={expenseChartData} />
          <Insights
            highestExpenseCategory={highestExpenseCategory}
            summary={summary}
            stats={stats}
          />
        </div>

        <TransactionForm
          onAddTransaction={handleAddTransaction}
          role={role}
        />

        <Filters
          filterType={filterType}
          setFilterType={setFilterType}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={categories}
          onResetFilters={handleResetFilters}
        />

        {role === "admin" && transactions.length > 0 && (
          <div className="flex justify-end">
            <button
              onClick={handleClearAllTransactions}
              className="rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Clear All Transactions
            </button>
          </div>
        )}

        <TransactionList
          transactions={filteredAndSortedTransactions}
          role={role}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </div>
    </div>
  );
}

export default App;