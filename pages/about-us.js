import Head from "next/head";

export default function AboutUs() {
  return (
    <>
      <Head>
        <title>About Us | Better Replica</title>
      </Head>

      <section className="about-hero">
        <div className="container">
          <h1>We’re making homeownership simpler, faster — and more accessible for all.</h1>
          <p className="muted">
            Our mission is to make getting a home loan so simple, it feels like magic.
          </p>
        </div>
      </section>

      <section className="about-intro container">
        <div className="about-grid">
          <div className="about-text">
            <h2>Who we are</h2>
            <p>
              Better is changing the way people buy and own homes. By combining
              technology with human expertise, we’re making it easier, faster,
              and more transparent to get a mortgage.
            </p>
            <p>
              Since our founding, we’ve funded billions in home loans and
              helped thousands of families achieve the dream of homeownership.
            </p>
          </div>
          <div className="about-image">
            <img src="/about-team.jpg" alt="Our Team" />
          </div>
        </div>
      </section>

      <section className="about-values container">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card card">
            <h3>Customer First</h3>
            <p>We put our customers at the center of everything we do.</p>
          </div>
          <div className="value-card card">
            <h3>Transparency</h3>
            <p>Clear, upfront pricing with no hidden fees.</p>
          </div>
          <div className="value-card card">
            <h3>Innovation</h3>
            <p>We use technology to remove barriers and simplify the process.</p>
          </div>
        </div>
      </section>
    </>
  );
}
