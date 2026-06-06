import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import Guestbook from "./components/Guestbook";
import { Terminal, Github, Mail, Globe, Brain, Code, FileText, ChevronRight } from "lucide-react";
import API from "./config";

export default function App() {
  const [activeTab, setActiveTab] = useState("about");
  const [currentTime, setCurrentTime] = useState("");
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dynamic real-time ticking clock for display
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch portfolio content from the backend Express database schema on mount
  useEffect(() => {
    const loadPortfolioData = async () => {
      try {
        const res = await fetch(`${API}/api/portfolio`);
        if (res.ok) {
          const data = await res.json();
          setProjects(data.projects);
          setSkills(data.skills);
        }
      } catch (e) {
        console.error("Failed to load portfolio details dynamic:", e);
      } finally {
        setLoading(false);
      }
    };
    loadPortfolioData();
  }, []);

  return (
    <div className="app-root" id="portfolio-app-root">
      {/* Top Banner Accent Line */}
      <div className="accent-line"></div>

      {/* Header Sticky Component */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="main-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <span>Syncing candidate kernel metadata matrices...</span>
          </div>
        ) : (
          <div className="content-sections">
            
            {/* Top Developer Terminal Breadcrumb / Context Indicators */}
            <section className="terminal-meta" id="terminal-meta-bar">
              <div className="terminal-meta__left">
                <ChevronRight className="icon-blue icon-sm" />
                <span>active_node:</span>
                <span className="value">navin_dev_server</span>
                <span className="sep">|</span>
                <span>environment:</span>
                <span className="env-value">Fullstack MERN</span>
              </div>
              <div className="terminal-meta__right">
                <span>⏱️ {currentTime || "Loading UTC stamp..."}</span>
              </div>
            </section>

            {/* Dynamic Tab Panel Content */}
            <div className="tab-content">
              {activeTab === "about" && (
                <div className="content-sections" id="tab-about-panel">
                  {/* Hero Intro Section */}
                  <Hero setActiveTab={setActiveTab} />

                  {/* Highlights section highlighting specific portfolio details */}
                  <section className="about-skills" id="about-skills-overview">
                    <div className="about-skills__left">
                      <div className="section-tag">
                        <Brain className="icon-sm" />
                        <span>Core Engineering</span>
                      </div>
                      <h3 className="section-heading">How I Orchestrate Algorithms</h3>
                      <p className="section-desc">
                        I am dedicated to writing math and structures from first-principles. By constructing layers, optimizers, and tracking schemas by hand, I achieve a lighter blueprint and transparent telemetry metrics.
                      </p>
                      
                      {/* Technical Resume action trigger */}
                      <div style={{ paddingTop: '0.5rem' }}>
                        <button
                          onClick={() => setActiveTab("skills")}
                          className="link-btn group"
                        >
                          <span>Check my skills compiler terminal</span>
                          <ChevronRight className="link-btn__arrow icon-sm" />
                        </button>
                      </div>
                    </div>

                    <div className="about-skills__cards">
                      {/* Card 1 */}
                      <div className="about-card">
                        <div className="about-card__header">
                          <Code className="icon-blue icon-sm" />
                          <h4 className="about-card__title">Computer Vision Pipelines</h4>
                        </div>
                        <p className="about-card__desc">
                          Experienced in processing video streams frame-by-frame and predicting metric arrays or counting volume flow directly on dynamic maps under 120ms intervals.
                        </p>
                      </div>
                      
                      {/* Card 2 */}
                      <div className="about-card">
                        <div className="about-card__header">
                          <Globe className="icon-indigo icon-sm" />
                          <h4 className="about-card__title">Full MERN Stack Engineering</h4>
                        </div>
                        <p className="about-card__desc">
                          Integrating MongoDB collections with robust Express API payload filters and React visual components to form highly interactive real-time portfolios.
                        </p>
                      </div>

                      {/* Card 3 */}
                      <div className="about-card">
                        <div className="about-card__header">
                          <span style={{ fontSize: '14px' }}>🧬</span>
                          <h4 className="about-card__title">Scratch Backprop Engines</h4>
                        </div>
                        <p className="about-card__desc">
                          Coding matrix models including linear node layers, backpropagation chain rule sequences, SGD multipliers, and vector coordinate graphs in Python.
                        </p>
                      </div>

                      {/* Card 4 */}
                      <div className="about-card">
                        <div className="about-card__header">
                          <FileText className="icon-purple icon-sm" />
                          <h4 className="about-card__title">Solid Computer Science Core</h4>
                        </div>
                        <p className="about-card__desc">
                          Strong foundations in Data Structures & Algorithms, complex DBMS schemas index optimization, polymorphism in Java, and basics of Cloud Computing.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {activeTab === "skills" && <SkillsSection />}

              {activeTab === "projects" && <ProjectsSection projects={projects} />}

              {activeTab === "guestbook" && <Guestbook />}
            </div>

          </div>
        )}
      </main>

      {/* Footer Details */}
      <footer className="footer" id="global-page-footer">
        <div className="footer__inner">
          <div className="footer__links">
            <a href="https://www.linkedin.com/in/navin-navin-72330637a" target="_blank" rel="noreferrer" className="footer__link footer__link-item"><Terminal className="icon-blue icon-sm" /> LinkedIn</a>
            <span>•</span>
            <a href="mailto:navinvnavinv7@gmail.com" className="footer__link">navinvnavinv7@gmail.com</a>
            <span>•</span>
            <a href="https://github.com/navinvnavinv7-maker" target="_blank" rel="noreferrer" className="footer__link">GitHub</a>
          </div>
          <p className="footer__desc">
            Designed with desktop precision and a responsive dark theme schema. Powered by a server-side Express runtime for portfolio APIs.
          </p>
          <div className="footer__copy">
            © 2026 Navin. Dedicated to first-principles computer science and engineering.
          </div>
        </div>
      </footer>
    </div>
  );
}
