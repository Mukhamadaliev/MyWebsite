import { useState, useEffect } from 'react';
import ServiceCard from '../components/ServiceCard';
import { servicesData } from '../data/mockData';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setServices(servicesData);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="page services-page">
      <div className="container">
        <section className="page-header">
          <h1>Our Services</h1>
          <p className="page-subtitle">Comprehensive digital solutions tailored to your needs</p>
        </section>

        {loading ? (
          <div className="loading">Loading services...</div>
        ) : (
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}

        <section className="cta-section">
          <h2>Ready to Get Started?</h2>
          <p>Let's discuss how we can help bring your project to life.</p>
          <a href="/contact" className="btn btn-primary">Contact Us</a>
        </section>
      </div>
    </div>
  );
}

export default Services;
