import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to MyWebsite</h1>
          <p className="hero-subtitle">Creating innovative digital solutions for modern businesses</p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">Our Services</Link>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <h2>Building the Future, One Project at a Time</h2>
          <p>
            We specialize in creating cutting-edge web applications, mobile apps, and digital experiences
            that help businesses thrive in the digital age. With a focus on innovation, quality, and user experience,
            we transform ideas into reality.
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>250+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
