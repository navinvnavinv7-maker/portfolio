import React from "react";
import { Terminal, Cpu, Database, ArrowRight, Code, Sparkles, BookOpen } from "lucide-react";

export default function Hero({ setActiveTab }) {
  const quickStats = [
    { label: "Core Projects Built", value: "3", desc: "MERN & Custom Computer-Vision Platform", icon: Code, color: "from-blue-500 to-cyan-500" },
    { label: "Math & AI Foundations", value: "Code-Level-NN", desc: "Backpropagation from scratch", icon: Cpu, color: "from-indigo-500 to-purple-500" },
    { label: "Full-Stack Specialty", value: "MERN Stack", desc: "React, Node, Express, MongoDB", icon: Database, color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="hero space-y-12">
      {/* Dynamic Introduction Hero Area */}
      <section className="hero__grid" id="hero-main-section">
        {/* Left column: Typography, summary, and action triggers */}
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles style={{ width: '0.875rem', height: '0.875rem' }} />
            <span>Ready for Opportunities • MERN & AI/ML Developer</span>
          </div>

          <h1 className="hero__title">
            Hi, I am <span className="hero__title-gradient">Navin</span>
          </h1>

          <p className="hero__subtitle">
            Full-Stack Developer constructing complex web ecosystems & custom AI models from scratch.
          </p>

          <p className="hero__desc">
            I specialize in the <span className="highlight">MERN stack</span> (MongoDB, Express, React, Node.js) and intermediate <span className="highlight">Neural Networks</span>. 
            Instead of just calling black-box APIs, I write multi-layer feed-forward algorithm backprop systems directly at the matrix algebra level. 
            My focus is making robust, low-latency, responsive visualizers for computer-vision and vehicle-tracking telemetry.
          </p>

          {/* Social CTAs */}
          <div className="hero__ctas">
            <button
              onClick={() => setActiveTab("projects")}
              className="btn-primary"
              id="cta-view-projects"
            >
              <span>Explore Project Playground</span>
              <ArrowRight style={{ width: '1rem', height: '1rem' }} />
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className="btn-secondary"
              id="cta-view-skills"
            >
              <span>Review Skills Terminal</span>
            </button>
          </div>
        </div>

        {/* Right column: Graphic/Dashboard card illustrating Navin's portfolio summary */}
        <div className="hero__card-wrapper" id="hero-graphic-card">
          <div className="hero__card group">
            {/* Background cyber grid gradient decoration */}
            <div className="hero__card-glow-1"></div>
            <div className="hero__card-glow-2"></div>

            <div className="hero__card-inner">
              {/* Profile Card Header */}
              <div className="hero__card-header">
                <div className="hero__avatar-ring">
                  <div className="hero__avatar">N</div>
                </div>
                <div>
                  <h3 className="hero__card-name">Navin</h3>
                  <p className="hero__card-email">navinvnavinv7@gmail.com</p>
                </div>
              </div>

              {/* Status Board */}
              <div className="status-board">
                <div className="status-board__header">
                  <span className="status-board__label">Core Expertise</span>
                  <span className="status-board__badge">Undergrad Tech Specialist</span>
                </div>
                <ul className="status-board__list">
                  <li className="status-board__item">
                    <span className="status-dot status-dot--blue"></span>
                    <span>Algorithms & Data Structures (DSA)</span>
                  </li>
                  <li className="status-board__item">
                    <span className="status-dot status-dot--indigo"></span>
                    <span>Express APIs & Database Schemas</span>
                  </li>
                  <li className="status-board__item">
                    <span className="status-dot status-dot--purple"></span>
                    <span>AI Matrix Derivation & Backprop</span>
                  </li>
                  <li className="status-board__item">
                    <span className="status-dot status-dot--emerald"></span>
                    <span>Data viz (Pandas, Numpy, Matplotlib)</span>
                  </li>
                </ul>
              </div>

              {/* Action buttons */}
              <div className="hero__card-action">
                <button onClick={() => setActiveTab("skills")}>
                  <BookOpen style={{ width: '0.875rem', height: '0.875rem' }} />
                  <span>Check dynamic skills directory</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bento panel */}
      <section className="stats-grid" id="hero-quick-stats-grid">
        {quickStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="stat-card" id={`stat-card-${i}`}>
              <div className={`stat-card__icon-bg bg-gradient-to-br ${stat.color}`}>
                <Icon style={{ width: '1.5rem', height: '1.5rem' }} />
              </div>
              <div style={{ position: 'relative' }}>
                <p className="stat-card__label">{stat.label}</p>
                <div className="stat-card__value">{stat.value}</div>
                <p className="stat-card__desc">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
