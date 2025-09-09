import { useRouter } from 'next/router'
import MortgageCalculator from '../components/MortgageCalculator'

export default function MortgagePage(){
  const router = useRouter()
  const { taxes, zip } = router.query
  const initial = {
    taxes: taxes ? Number(taxes) : 3000,
  }

  return (
    <div className="container">
      <h2>Mortgage Calculator</h2>
      {zip && <p className="muted">Using ZIP: {zip}</p>}
      <MortgageCalculator initial={initial} />
    </div>
  )
}