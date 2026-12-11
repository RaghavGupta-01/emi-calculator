import { useState } from 'react'
import { calculateEMI, calculateTotalInterest } from '../calculateInterest'
import { validateEmiForm, type EmiFormErrors } from '../emiValidation'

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
    <section>
      <form onSubmit={handleCalculate} noValidate>
        <div>
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.principal && <p className="error">{errors.principal}</p>}
        </div>
        <div>
          <label htmlFor="interest-rate">Interest Rate (%)</label>
          <input
            id="interest-rate"
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
          {errors.annualRate && <p className="error">{errors.annualRate}</p>}
        </div>
        <div>
          <label htmlFor="tenure">Tenure (months)</label>
          <input
            id="tenure"
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
          {errors.tenureMonths && <p className="error">{errors.tenureMonths}</p>}
        </div>
        <button type="submit">Calculate</button>
      </form>
      {result && (
        <div>
          <p>Monthly EMI: {result.monthlyEMI.toFixed(2)}</p>
          <p>Total Interest: {result.totalInterest.toFixed(2)}</p>
        </div>
      )}
    </section>
  )
}
