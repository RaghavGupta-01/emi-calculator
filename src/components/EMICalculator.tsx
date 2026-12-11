import { useState } from 'react';
import { calculateEMI, calculateTotalInterest } from '../calculateInterest';
import { validateEmiForm, type EmiFormErrors } from '../emiValidation';
import './EMICalculator.css';

export function EMICalculator() {
  const [amount, setAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [errors, setErrors] = useState<EmiFormErrors>({});
  const [result, setResult] = useState<{
    monthlyEMI: number;
    totalInterest: number;
  } | null>(null);

  const handleCalculate = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const principal = parseFloat(amount);
    const rate = parseFloat(interestRate);
    const tenureMonths = parseFloat(tenure);

    const validationErrors = validateEmiForm(principal, rate, tenureMonths);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setErrors({});
    const monthlyEMI = calculateEMI(principal, rate, tenureMonths);
    const totalInterest = calculateTotalInterest(principal, rate, tenureMonths);

    setResult({ monthlyEMI, totalInterest });
  }

  return (
    <section className="emi-card" aria-label="EMI Calculator">
      <form className="emi-form" onSubmit={handleCalculate} noValidate>
        <div className="form-field">
          <label className="form-label" htmlFor="amount">
            Amount (₹)
          </label>
          <input
            id="amount"
            className="form-input"
            type="number"
            placeholder="e.g. ₹500000"
            aria-invalid={Boolean(errors.principal)}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.principal && (
            <p className="error" role="alert">
              {errors.principal}
            </p>
          )}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="interest-rate">
            Interest Rate (%)
          </label>
          <input
            id="interest-rate"
            className="form-input"
            type="number"
            placeholder="e.g. 8.5"
            aria-invalid={Boolean(errors.annualRate)}
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
          {errors.annualRate && (
            <p className="error" role="alert">
              {errors.annualRate}
            </p>
          )}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="tenure">
            Tenure (months)
          </label>
          <input
            id="tenure"
            className="form-input"
            type="number"
            placeholder="e.g. 60"
            aria-invalid={Boolean(errors.tenureMonths)}
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
          {errors.tenureMonths && (
            <p className="error" role="alert">
              {errors.tenureMonths}
            </p>
          )}
        </div>
        <button className="calculate-btn" type="submit">
          <span className="calculate-btn-text">Calculate</span>
        </button>
      </form>

      {result && (
        <div className="emi-results" aria-live="polite">
          <div className="result-item">
            <span className="result-label">Monthly EMI</span>
            <span className="result-value">₹{result.monthlyEMI.toFixed(2)}</span>
          </div>
          <div className="result-item">
            <span className="result-label">Total Interest</span>
            <span className="result-value">
              ₹{result.totalInterest.toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
