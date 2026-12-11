import { useState } from 'react'
import { calculateEMI, calculateTotalInterest } from './calculateInterest'

function App() {
  const [amount, setAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [result, setResult] = useState<{
    monthlyEMI: number
    totalInterest: number
  } | null>(null)

  const handleCalculate = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const principal = Number(amount)
    const rate = Number(interestRate)
    const tenureMonths = Number(tenure)

    const monthlyEMI = calculateEMI(principal, rate, tenureMonths)
    const totalInterest = calculateTotalInterest(principal, rate, tenureMonths)

    setResult({ monthlyEMI, totalInterest })
  }

  return (
    <main>
      <h1>EMI Calculator</h1>
      <form onSubmit={handleCalculate}>
        <div>
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="interest-rate">Interest Rate (%)</label>
          <input
            id="interest-rate"
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="tenure">Tenure (months)</label>
          <input
            id="tenure"
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>
        <button type="submit">Calculate</button>
      </form>
      {result && (
        <div>
          <p>Monthly EMI: {result.monthlyEMI.toFixed(2)}</p>
          <p>Total Interest: {result.totalInterest.toFixed(2)}</p>
        </div>
      )}
    </main>
  )
}

export default App
