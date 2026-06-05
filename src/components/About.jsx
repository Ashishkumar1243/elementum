import React from 'react';
import './About.css';
import meetingImg from '../assets/meeting.png';

const About = () => {
  return (
    <section className="about">
      {/* Pink glow blob */}
      <div className="about-blob"></div>

      <div className="about-inner">
        {/* Left text */}
        <div className="about-text">
          <h2>
            <span className="underline-orange">Tomorrow</span> should<br/>
            be better than <span className="highlight-green">today</span>
          </h2>
          <p>
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#studio" className="read-more">
            Read more <span className="arrow-line">——→</span>
          </a>
        </div>

        {/* Right image with red square accent */}
        <div className="about-image-wrap">
          <div className="about-red-square"></div>
          <div className="about-circle-img">
            <img src={meetingImg} alt="team meeting" />
          </div>
          {/* Coral curved line */}
          <svg className="about-curve" viewBox="0 0 400 80" fill="none">
            <path d="M0 60 Q100 -20 200 40 Q300 100 400 20"
              stroke="#e8534a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default About;