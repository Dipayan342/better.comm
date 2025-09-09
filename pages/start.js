import { useState } from "react";
import { Home, RefreshCw, DollarSign, Smartphone, Percent } from "lucide-react";

export default function StartPage() {
  const [step, setStep] = useState(0);

  return (
    <div className="start-wrapper">
      <header className="start-header">
        <div className="logo">Better <span>Mortgage</span></div>
      </header>

      <main className="start-main">
        {/* Avatar/Icon */}
        <div className="avatar">
          <Home size={28} />
        </div>

        {/* Greeting */}
        <h2>Hi, I'm Betsy!</h2>
        <p className="subtitle">What can I help you with?</p>

        {/* Options */}
        <div className="option-card">
          <button className="option">
            <Home size={22} /> Buying a home
          </button>
          <button className="option">
            <RefreshCw size={22} /> Refinancing my mortgage
          </button>
          <button className="option">
            <DollarSign size={22} /> Get cash from my home
          </button>
        </div>

        {/* Stats */}
        <div className="stats">
          <div>
            <h3>$100B</h3>
            <p>home loans funded entirely online</p>
          </div>
          <div>
            <h3>400K</h3>
            <p>Customers who chose a Better Mortgage</p>
          </div>
        </div>

        {/* Unlock Section */}
        <div className="unlock-box">
          <p>After a few questions, you'll unlock:</p>
          <ul>
            <li><Percent size={18}/> Custom mortgage rates</li>
            <li><DollarSign size={18}/> Exclusive offers</li>
            <li><Smartphone size={18}/> A personalized dashboard</li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-columns">
          <div>
            <h4>Contact Us</h4>
            <p>Schedule a conversation</p>
            <p>hello@better.com</p>
            <p>415-523-8837</p>
            <p>FAQ</p>
            <p>Resources</p>
          </div>
          <div>
            <h4>Legal</h4>
            <p>NMLS Consumer Access</p>
            <p>Privacy Policy</p>
            <p>Terms of Use</p>
            <p>Disclosures & Licensing</p>
            <p>Affiliated Business</p>
          </div>
        </div>
        <p className="copyright">
          © 2025 Better Home & Finance Holding Company and/or its affiliates. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
