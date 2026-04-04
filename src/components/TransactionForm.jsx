import { useState } from "react";

const TransactionForm = ({ onAddTransaction, role }) => {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    type: "expense",
    date: "",
  });

  if (role !== "admin") {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? Number(value) || "" : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.amount ||
      !formData.category ||
      !formData.type ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...formData,
    };

    onAddTransaction(newTransaction);

    setFormData({
      title: "",
      amount: "",
      category: "",
      type: "expense",
      date: "",
    });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-gray-900">Add Transaction</h2>
        <p className="mt-1 text-sm text-gray-500">
          Create a new income or expense entry.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        <input
          type="text"
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        />

        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        />

        <input
          type="text"
          name="category"
          placeholder="Enter category"
          value={formData.category}
          onChange={handleChange}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
        />

        <button
          type="submit"
          className="rounded-2xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;