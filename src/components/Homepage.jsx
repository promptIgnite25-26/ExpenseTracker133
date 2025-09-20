import React, { useState, useEffect, useRef } from "react";
import { Chart, ArcElement, Tooltip, Legend, PieController } from "chart.js";
import Header from "./Header";

Chart.register(PieController, ArcElement, Tooltip, Legend);

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const Homepage = () => {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [monthYear, setMonthYear] = useState("");
  const [description, setDescription] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");

  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const currentYear = new Date().getFullYear();
  const monthOptions = monthNames.map((name, i) => ({
    label: `${name} ${currentYear}`,
    value: `${currentYear}-${i + 1}`,
  }));

  // Create chart only once
  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");
    chartInstance.current = new Chart(ctx, {
      type: "pie",
      data: {
        labels: [],
        datasets: [
          {
            data: [],
            backgroundColor: [
              "#3498db",
              "#e74c3c",
              "#2ecc71",
              "#f39c12",
              "#9b59b6",
              "#1abc9c",
              "#34495e",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "top" },
          tooltip: {
            callbacks: {
              label: function (context) {
                let label = context.label || "";
                if (label) label += ": ";
                if (context.parsed !== null) {
                  label += new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "IND",
                  }).format(context.parsed);
                }
                return label;
              },
            },
          },
        },
      },
    });

    return () => {
      // Cleanup chart on unmount
      chartInstance.current.destroy();
    };
  }, []);

  // Update chart whenever expenses or selectedMonth changes
  useEffect(() => {
    if (!chartInstance.current) return;
    const filteredExpenses =
      selectedMonth === "all"
        ? expenses
        : expenses.filter((exp) => exp.monthYear === selectedMonth);

    const categoryData = filteredExpenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    chartInstance.current.data.labels = Object.keys(categoryData);
    chartInstance.current.data.datasets[0].data = Object.values(categoryData);
    chartInstance.current.update();
  }, [expenses, selectedMonth]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category || !monthYear) return;

    const newExpense = {
      amount: parseFloat(amount),
      category,
      description,
      date: new Date().toLocaleDateString(),
      monthYear,
    };

    setExpenses((prev) => [...prev, newExpense]);
    setAmount("");
    setCategory("");
    setMonthYear("");
    setDescription("");
  };

  const filteredExpenses =
    selectedMonth === "all"
      ? expenses
      : expenses.filter((exp) => exp.monthYear === selectedMonth);

  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const uniqueMonths = [...new Set(expenses.map((exp) => exp.monthYear))];

  return (
    <>
      <Header></Header>
      <div className="expense-tracker">
        <div className="form-section">
          <h2 className="form-title">Add New Expense</h2>
          <form className="expense-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="amount">Amount ($)</label>
              <input
                type="number"
                id="amount"
                className="input-amount"
                placeholder="e.g., 25.50"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className="select-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="" disabled>
                  ---Select a Category
                </option>
                <option value="transportation">Transportation</option>
                <option value="entertainment">Entertainment</option>
                <option value="groceries">Groceries</option>
                <option value="rent">Rent</option>
                <option value="utilities">Utilities</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="month">Month</label>
              <select
                id="month"
                className="select-month"
                value={monthYear}
                onChange={(e) => setMonthYear(e.target.value)}
                required
              >
                <option value="" disabled>
                  ---Select a Month
                </option>
                {monthOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                className="input-description"
                placeholder="e.g., Weekly grocery run"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-submit">
              Add Expense
            </button>
          </form>
        </div>

        <div className="report-section">
          <h2 className="report-title">Monthly Report</h2>
          <div className="month-filter">
            <button
              className={selectedMonth === "all" ? "active" : ""}
              onClick={() => setSelectedMonth("all")}
            >
              All Months
            </button>
            {uniqueMonths.map((month) => {
              const [year, monthIndex] = month.split("-");
              return (
                <button
                  key={month}
                  className={selectedMonth === month ? "active" : ""}
                  onClick={() => setSelectedMonth(month)}
                >
                  {`${monthNames[parseInt(monthIndex) - 1]} ${year}`}
                </button>
              );
            })}
          </div>

          <h3 className="summary">Total Spent: ${totalSpent.toFixed(2)}</h3>

          <div className="chart-container">
            <canvas ref={chartRef}></canvas>
          </div>

          <h3>Recent Expenses</h3>
          <table className="expense-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No expenses yet. Add one above!
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp, idx) => (
                  <tr key={idx}>
                    <td>{exp.date}</td>
                    <td>{exp.description}</td>
                    <td>{exp.category}</td>
                    <td>${exp.amount.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Homepage;
