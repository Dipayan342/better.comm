import { useState, useEffect } from 'react'

function calcMonthlyPayment(principal, annualRate, years, yearlyTaxes=0, monthlyInsurance=0) {
  const monthlyRate = annualRate / 12 / 100
  const n = years * 12
  if (monthlyRate === 0) return principal / n + (yearlyTaxes/12) + monthlyInsurance
  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
  return payment + (yearlyTaxes/12) + monthlyInsurance
}

export default function MortgageCalculator({ initial }){
  const [price, setPrice] = useState(initial?.price || 400000)
  const [down, setDown] = useState(initial?.down || 80000)
  const [rate, setRate] = useState(initial?.rate || 6.0)
  const [years, setYears] = useState(initial?.years || 30)
  const [taxes, setTaxes] = useState(initial?.taxes || 3000)
  const [insurance, setInsurance] = useState(initial?.insurance || 100)
  const [result, setResult] = useState(null)

  useEffect(()=>{
    const principal = Math.max(0, price - down)
    const monthly = calcMonthlyPayment(principal, rate, years, taxes, insurance)
    setResult({monthly: monthly, principal})
  }, [price, down, rate, years, taxes, insurance])

  return (
    <section className="calculator">
      <div className="calc-grid container">
        <div className="calc-form card">
          <h3>Mortgage calculator</h3>
          <label>Home price</label>
          <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />

          <label>Down payment</label>
          <input type="number" value={down} onChange={e=>setDown(Number(e.target.value))} />

          <label>Interest rate (annual %)</label>
          <input type="number" step="0.01" value={rate} onChange={e=>setRate(Number(e.target.value))} />

          <label>Term (years)</label>
          <select value={years} onChange={e=>setYears(Number(e.target.value))}>
            <option>15</option>
            <option>20</option>
            <option>25</option>
            <option>30</option>
          </select>

          <label>Yearly property taxes</label>
          <input type="number" value={taxes} onChange={e=>setTaxes(Number(e.target.value))} />

          <label>Monthly insurance</label>
          <input type="number" value={insurance} onChange={e=>setInsurance(Number(e.target.value))} />
        </div>

        <div className="calc-summary card">
          <h4>Estimated monthly payment</h4>
          <div className="monthly">
            {result ? (
              <>
                <div className="amount">${result.monthly.toFixed(2)}</div>
                <div className="breakdown">Principal & interest: ${(result.monthly - (taxes/12) - insurance).toFixed(2)}</div>
                <div className="breakdown">Taxes: ${(taxes/12).toFixed(2)} • Insurance: ${insurance.toFixed(2)}</div>
                <div className="small">Loan amount: ${result.principal.toLocaleString()}</div>
              </>
            ) : <div>—</div>}
          </div>
          <button className="btn-primary full">Get started</button>
        </div>
      </div>
    </section>
  )
}