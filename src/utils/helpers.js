export const calculateSummary = (transactions) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expenses;

  return { income, expenses, balance };
};

export const getExpenseByCategory = (transactions) => {
  const expenseTransactions = transactions.filter(
    (item) => item.type === "expense"
  );

  const categoryMap = {};

  expenseTransactions.forEach((item) => {
    if (categoryMap[item.category]) {
      categoryMap[item.category] += item.amount;
    } else {
      categoryMap[item.category] = item.amount;
    }
  });

  return Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount,
  }));
};

export const getHighestExpenseCategory = (transactions) => {
  const categoryData = getExpenseByCategory(transactions);

  if (categoryData.length === 0) return null;

  return categoryData.reduce((max, current) =>
    current.amount > max.amount ? current : max
  );
};

export const getIncomeExpenseChartData = (transactions) => {
  const { income, expenses } = calculateSummary(transactions);

  return [
    { name: "Income", amount: income },
    { name: "Expenses", amount: expenses },
  ];
};

export const getTransactionStats = (transactions) => {
  const incomeCount = transactions.filter(
    (item) => item.type === "income"
  ).length;

  const expenseCount = transactions.filter(
    (item) => item.type === "expense"
  ).length;

  return {
    totalTransactions: transactions.length,
    incomeCount,
    expenseCount,
  };
};