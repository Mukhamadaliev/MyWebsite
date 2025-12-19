function About() {
  return (
    <div className="page about-page">
      <div className="container">
        <section className="page-header">
          <h1>About Us</h1>
          <p className="page-subtitle">Learn more about our mission, vision, and values</p>
        </section>

        <section className="about-content">
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2014, MyWebsite started as a small team of passionate developers with a big vision:
              to help businesses succeed in the digital world. Over the years, we've grown into a full-service
              digital agency, but our core mission remains the same.
            </p>
            <p>
              We believe in the power of technology to transform businesses and improve lives. Every project
              we undertake is an opportunity to make a positive impact, and we approach each challenge with
              creativity, dedication, and expertise.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              To empower businesses through innovative digital solutions that drive growth, enhance user
              experiences, and create lasting value. We strive to be more than just a service provider –
              we aim to be a trusted partner in our clients' success.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>Innovation</h3>
                <p>We constantly explore new technologies and methodologies to deliver cutting-edge solutions.</p>
              </div>
              <div className="value-item">
                <h3>Quality</h3>
                <p>We maintain the highest standards in everything we do, from code to customer service.</p>
              </div>
              <div className="value-item">
                <h3>Collaboration</h3>
                <p>We work closely with our clients, treating their success as our own.</p>
              </div>
              <div className="value-item">
                <h3>Integrity</h3>
                <p>We operate with honesty, transparency, and accountability in all our relationships.</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <ul className="benefits-list">
              <li>Experienced team of developers, designers, and strategists</li>
              <li>Proven track record of successful projects across various industries</li>
              <li>Agile development methodology for faster delivery</li>
              <li>Ongoing support and maintenance</li>
              <li>Competitive pricing without compromising quality</li>
              <li>Client-centric approach with clear communication</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
