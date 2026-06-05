import React from 'react';
import './Newsletter.css';
import purpleDrop from '../assets/purple-drop.png';

const Newsletter = () => {
  return (
    <section className="newsletter">
      {/* Double arrow SVG at top */}
      <svg className="newsletter-arrows" viewBox="0 0 200 80" fill="none">
        <path d="M80 10 Q60 40 40 70" stroke="#e8534a" strokeWidth="2" strokeLinecap="round"/>
        <path d="M100 10 Q80 40 60 70" stroke="#e8534a" strokeWidth="2" strokeLinecap="round"/>
        <path d="M38 65 L40 71 L46 68" fill="none" stroke="#e8534a" strokeWidth="2" strokeLinecap="round"/>
        <path d="M58 65 L60 71 L66 68" fill="none" stroke="#e8534a" strokeWidth="2" strokeLinecap="round"/>
      </svg>

      {/* Purple drop */}
      <div className="newsletter-purple">
  <img src={purpleDrop} alt="" width="90" />
</div>

      <h2>Subscribe to<br/>our newsletter</h2>
      <p>To make your stay special and even more memorable</p>
      <button className="subscribe-btn">Subscribe Now</button>
    </section>
  );
};

export default Newsletter;