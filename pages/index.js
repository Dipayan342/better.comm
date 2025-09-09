import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <h1>Buy a home you love — with confidence</h1>
            <p>
              Competitive rates, fast online approval, and helpful people when you need them.
            </p>
            <div className="hero-cta">
              <Link href="/start" className="btn-primary large">
                Start your application
              </Link>
              <Link href="/mortgage-calculator" className="btn-ghost">
                Mortgage calculator
              </Link>
            </div>
          </div>
          <div className="hero-right">
            <div className="card hero-card">
              <h3>Prequalify in minutes</h3>
              <p>See what you can afford — no commitment.</p>
              <button className="btn-primary full">Prequalify now</button>
            </div>
          </div>
        </div>
      </section>

      <section className="features container">
        <div className="feature-grid">
          <div className="feature card">
            <h4>Competitive rates</h4>
            <p>Transparent pricing and low fees.</p>
          </div>
          <div className="feature card">
            <h4>Fast approvals</h4>
            <p>Get an answer quickly with our online process.</p>
          </div>
          <div className="feature card">
            <h4>Support when needed</h4>
            <p>Mortgage experts available to guide you.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
