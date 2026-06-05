import React from 'react';
import './Testimonials.css';

import t1 from '../assets/testimonials/t1.png';
import t2 from '../assets/testimonials/t2.png';
import t3 from '../assets/testimonials/t3.png';
import t4 from '../assets/testimonials/t4.png';
import t5 from '../assets/testimonials/t5.png';
import t6 from '../assets/testimonials/t6.png';
import t7 from '../assets/testimonials/t7.png';
import t8 from '../assets/testimonials/t8.png';

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-inner">

        {/* Left floating avatars */}
        <div className="avatar-col avatar-col--left">
          <div className="float-avatar float-avatar--md">
            <img src={t1} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--sm">
            <img src={t2} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--xl">
            <img src={t3} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--md">
            <img src={t4} alt="customer" />
          </div>
        </div>

        {/* Center content */}
        <div className="testimonials-center">
          <h2>
            <span className="highlight-green">What</span> our customer<br/>
            says <span className="underline-orange">About Us</span>
          </h2>

          <div className="quote-card">
            <div className="quote-mark quote-open">"</div>
            <p>
              Elementum delivered the site with inthe timeline as they requested.
              Inthe end, the client found a 50% increase in traffic with in days
              since its launch. They also had an impressive ability to use
              technologies that the company hasnt used, which have also proved
              to be easy to use and reliable
            </p>
            <div className="quote-mark quote-close">"</div>
          </div>
        </div>

        {/* Right floating avatars */}
        <div className="avatar-col avatar-col--right">
          <div className="float-avatar float-avatar--md">
            <img src={t5} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--sm">
            <img src={t6} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--sm">
            <img src={t7} alt="customer" />
          </div>
          <div className="float-avatar float-avatar--xl">
            <img src={t8} alt="customer" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;