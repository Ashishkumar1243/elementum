import React from 'react';
import './Hero.css';
import purpleDrop from '../assets/purple-drop.png';

import person1 from '../assets/team/person1.png';
import person2 from '../assets/team/person2.png';
import person3 from '../assets/team/person3.png';
import person4 from '../assets/team/person4.png';
import person5 from '../assets/team/person5.png';
import person6 from '../assets/team/person6.png';
import person7 from '../assets/team/person7.png';
import person8 from '../assets/team/person8.png';

const teamMembers = [
  { id: 1, size: 'lg',  top: '20%', left: '2%',  src: person1 },
  { id: 2, size: 'xl',  top: '0%',  left: '18%', src: person2 },
  { id: 3, size: 'md',  top: '50%', left: '24%', src: person3 },
  { id: 4, size: 'xl',  top: '5%',  left: '38%', src: person4 },
  { id: 5, size: 'md',  top: '45%', left: '48%', src: person5 },
  { id: 6, size: 'lg',  top: '0%',  left: '60%', src: person6 },
  { id: 7, size: 'md',  top: '40%', left: '70%', src: person7 },
  { id: 8, size: 'xl',  top: '0%',  left: '82%', src: person8 },
];

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Decorative squiggle left */}
      <div className="hero-squiggle">
        <svg width="80" height="160" viewBox="0 0 80 160">
          <path d="M60 10 Q10 50 60 80 Q110 110 60 150"
            fill="none" stroke="#e8534a" strokeWidth="3" strokeLinecap="round"/>
          <path d="M40 10 Q-10 50 40 80 Q90 110 40 150"
            fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Purple drop shape */}
      <div className="hero-purple-drop">
  <img src={purpleDrop} alt="" width="80" />
</div>

      {/* Main heading */}
      <div className="hero-heading">
        <h1>
          The <span className="underline-orange">thinkers</span> and<br/>
          doers were <span className="highlight-pink">changing</span><br/>
          the <span className="highlight-green">status</span> Quo with
        </h1>
      </div>

      {/* Subtitle */}
      <p className="hero-subtitle">
        We are a team of strategists, designers communicators, researchers. Togeather,<br/>
        we belive that progress only hghappens when you refuse to play things safe.
      </p>

      {/* Team member circles */}
      <div className="hero-team">
        {teamMembers.map(member => (
          <div
            key={member.id}
            className={`team-circle team-circle--${member.size}`}
            style={{ top: member.top, left: member.left }}
          >
            <img src={member.src} alt={`team member ${member.id}`} />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Hero;