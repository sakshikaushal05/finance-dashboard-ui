# Finance Dashboard UI

A responsive finance dashboard built with React, Vite, Tailwind CSS, and Recharts.  
This project was created as part of a frontend assessment assignment.

## Features

- Dashboard summary cards for:
  - Total Balance
  - Total Income
  - Total Expenses
- Transaction list with:
  - Title
  - Amount
  - Category
  - Type
  - Date
- Add transaction form
- Delete transaction functionality
- Role-based UI:
  - Admin can add/delete transactions
  - Viewer has read-only access
- Filters and sorting:
  - Filter by type
  - Filter by category
  - Sort by latest/oldest
  - Sort by amount
- Expense chart by category
- Financial insights section
- localStorage persistence
- Reset filters
- Responsive layout for different screen sizes

## Preview

<img width="100%" alt="Finance Dashboard Preview" src="./public/preview.png" />

## Tech Stack

- React
- Vite
- Tailwind CSS
- Recharts
- JavaScript

## Project Structure

```bash
src/
  components/
    Header.jsx
    SummaryCards.jsx
    TransactionForm.jsx
    Filters.jsx
    TransactionList.jsx
    ExpenseChart.jsx
    Insights.jsx
  data/
    mockData.js
  utils/
    helpers.js
  App.jsx
  main.jsx
  index.css