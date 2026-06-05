import React from 'react';
import './Services.css';

const services = [
  {
    tag: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
  },
  {
    tag: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    tag: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      {/* Coral curved line */}
      <svg className="services-curve" viewBox="0 0 600 200" fill="none">
        <path d="M500 10 Q400 80 350 140 Q300 200 250 160"
          stroke="#e8534a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      </svg>

      <div className="services-header">
        <h2>
          What we <span className="highlight-green">can</span><br/>
          <span className="underline-orange">offer</span> you!
        </h2>
      </div>

      <div className="services-list">
        {services.map((service, i) => (
          <div key={i} className="service-row">
            <span className="service-tag">{service.tag}</span>
            <h3 className="service-title">{service.title}</h3>
            <span className="service-arrow">——→</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;