import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <Link href="/">
            <span className="logo-line logo-top">Better<span className="dot">.</span></span>
            <span className="logo-line logo-bottom">Mortgage</span>
          </Link>
        </div>
        <nav className="nav">
          <Link href="/about-us">About Us</Link>
          <Link href="/mortgage-calculator">Calculator</Link>
          <Link href="/start">Start</Link>
        </nav>
      </div>
    </header>
  );
}