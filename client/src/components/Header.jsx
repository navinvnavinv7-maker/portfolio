import React from "react";
import { Terminal, Github, Mail, Cpu, Briefcase, MessageSquare, User } from "lucide-react";

export default function Header({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills Terminal", icon: Cpu },
    { id: "projects", label: "Projects Playground", icon: Briefcase },
    { id: "guestbook", label: "Guest Messages", icon: MessageSquare },
  ];

  return (
    <header className="header">
      <div className="header__inner">
        {/* Name / Brand Logos */}
        <div 
          onClick={() => setActiveTab("about")} 
          className="header__brand"
          id="header-brand-logo"
        >
          <div className="header__brand-icon">
            <Terminal className="animate-pulse" style={{ width: '1.25rem', height: '1.25rem' }} />
          </div>
          <div>
            <span className="header__brand-name">
              Navin<span>.dev</span>
            </span>
            <div className="header__brand-sub">
              MERN & AI Developer
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="header__nav" id="desktop-nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`header__nav-btn ${isActive ? "header__nav-btn--active" : ""}`}
              >
                <Icon className="nav-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Social Contacts */}
        <div className="header__social" id="header-social-actions">
          <a
            href="https://github.com/navinvnavinv7-maker"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
            id="social-github-btn"
            title="GitHub Profile"
          >
            <Github style={{ width: '1.125rem', height: '1.125rem' }} />
          </a>
          <a
            href="mailto:navinvnavinv7@gmail.com"
            className="social-btn"
            id="social-mail-btn"
            title="Email Navin"
          >
            <Mail style={{ width: '1.125rem', height: '1.125rem' }} />
          </a>
        </div>
      </div>
      
      {/* Mobile Sticky Tab Navigation */}
      <div className="header__mobile-nav" id="mobile-nav-scroller">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`mobile-nav-btn ${isActive ? "mobile-nav-btn--active" : ""}`}
            >
              <Icon style={{ width: '1.125rem', height: '1.125rem' }} />
              <span>{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
