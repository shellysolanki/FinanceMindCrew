import React, { useMemo, useState } from 'react';

// Dummy data for demonstration
const expenses = [
  { amount: 100, date: '2025-09-01' },
  { amount: 50, date: '2025-09-02' },
  { amount: 80, date: '2025-09-03' },
  { amount: 120, date: '2025-09-04' },
];

// Initial budget value
const initialBudget = 2000;

function getOverspendPrediction(expenses, budget) {
  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const daysPassed = Math.floor((today - monthStart) / (1000 * 60 * 60 * 24)) + 1;
  const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
  const dailyAvg = totalSpent / daysPassed;
  if (dailyAvg === 0) return null;
  const daysToOverspend = Math.floor(budget / dailyAvg);
  if (daysToOverspend < 30) {
    return `At this rate, you will overspend your budget by the ${daysToOverspend}th of the month.`;
  }
  return null;
}


const BudgetDashboard = () => {
  const [budget, setBudget] = useState(initialBudget);
  const [inputValue, setInputValue] = useState(budget);
  const prediction = useMemo(() => getOverspendPrediction(expenses, budget), [budget]);
  const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);

  const handleBudgetChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    const value = parseInt(inputValue, 10);
    if (!isNaN(value) && value > 0) {
      setBudget(value);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Budget Dashboard</h2>
      <form onSubmit={handleBudgetSubmit} className="mb-4 flex items-center gap-2">
        <label htmlFor="budget" className="font-medium">Monthly Budget:</label>
        <input
          id="budget"
          type="number"
          min="1"
          value={inputValue}
          onChange={handleBudgetChange}
          className="border rounded px-2 py-1 w-28"
        />
        <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">Update</button>
      </form>
      <div className="mb-2">Total Spent: <b>₹{totalSpent}</b></div>
      <div className="mb-4">Remaining: <b>₹{budget - totalSpent}</b></div>
      {prediction && (
        <div className="p-3 bg-yellow-100 text-yellow-800 rounded mb-4">{prediction}</div>
      )}
      <h3 className="font-semibold mb-2">Expenses</h3>
      <ul className="list-disc pl-5">
        {expenses.map((e, i) => (
          <li key={i}>{e.date}: ₹{e.amount}</li>
        ))}
      </ul>
    </div>
  );
};

export default BudgetDashboard;
