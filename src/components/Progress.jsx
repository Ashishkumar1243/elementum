import React from 'react';
import './Progress.css';
import workImg from "../assets/work.png"

const Progress = () => {
  return (
    <section className="progress-section">
      {/* Coral curved line across top */}
      <svg className="progress-curve" viewBox="0 0 1200 100" fill="none">
        <path d="M0 80 Q300 -20 600 50 Q900 120 1200 20"
          stroke="#e8534a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      </svg>

      <div className="progress-inner">
        {/* Left image with triangles */}
        <div className="progress-image-wrap">
          <div className="triangle triangle--top-left"></div>
          <div className="progress-circle-img">
            <img src={workImg} alt="team meeting" />
          </div>
          <div className="triangle triangle--bottom-right"></div>
        </div>

        {/* Right text */}
        <div className="progress-text">
          <h2>
            <span className="highlight-green">See</span> how we can<br/>
            help you <span className="underline-orange">progress</span>
          </h2>
          <p>
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#services" className="read-more">
            Read more <span className="arrow-line">——→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Progress;