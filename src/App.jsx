
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [years, setYears] = useState("5");

  const calculateEMI = () => {
    const principal = Number(amount);
    const interest = Number(rate);
    const tenure = Number(years);

    if (
      amount === "" ||
      rate === "" ||
      years === "" ||
      !Number.isFinite(principal) ||
      !Number.isFinite(interest) ||
      !Number.isFinite(tenure) ||
      principal <= 0 ||
      interest < 0 ||
      tenure <= 0
    ) {
      return null;
    }

    const monthlyRate = interest / 1200;
    const months = tenure * 12;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * power) / (power - 1);
    }

    const totalPayment = emi * months;

    return {
      emi,
      totalInterest: totalPayment - principal,
      totalPayment
    };
  };

  const result = calculateEMI();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="app">
      <div className="calculator">

        <header className="header">
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan payments easily</p>
        </header>

        <div className="content">

          <div className="input-section">
            <h2>Loan Details</h2>

            <label>Loan Amount (₹)</label>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter loan amount"
            />

            <label>Annual Interest Rate (%)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter interest rate"
            />

            <label>Loan Tenure (Years)</label>
            <input
              type="number"
              min="1"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="Enter loan tenure"
            />

            {!result && (
              <p className="error">
                Please enter valid loan details.
              </p>
            )}
          </div>

          <div className="result-section">
            <h2>Your Loan Summary</h2>

            {result && (
              <>
                <div className="emi-card">
                  <p>Monthly EMI</p>
                  <h1>{formatCurrency(result.emi)}</h1>
                </div>

                <div className="result-item">
                  <span>Loan Amount</span>
                  <strong>{formatCurrency(Number(amount))}</strong>
                </div>

                <div className="result-item">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(result.totalInterest)}</strong>
                </div>

                <div className="result-item">
                  <span>Total Payment</span>
                  <strong>{formatCurrency(result.totalPayment)}</strong>
                </div>
              </>
            )}
          </div>

        </div>

        <footer className="footer">
          Loan EMI Calculator | Built with React.js
        </footer>

      </div>
    </div>
  );
}

export default App;
