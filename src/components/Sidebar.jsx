import { useState } from 'react';
import { personal, navItems } from '../data/portfolio.js';
import { Linkedin, Github, Instagram, Menu, X } from 'lucide-react';

export default function Sidebar() {
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id) => {
    setActive(id);
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="mobile-header">
        <div className="mobile-logo">{personal.name}</div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-profile">
          <div className="avatar-wrapper">
            <img 
              src="/chatgpt-hero.png" 
              alt="Adnan Shaikh" 
              className="avatar-img"
              onError={(e) => { e.target.src = "https://placehold.co/200x200/e2e8f0/475569?text=AS" }}
            />
          </div>
          <h1 className="sidebar-name">{personal.name}</h1>
          <div className="sidebar-title">{personal.title}</div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              className={`nav-link ${active === id ? 'active' : ''}`}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-socials">
          <a href={`https://${personal.linkedin}`} target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
          <a href={`https://${personal.github}`} target="_blank" rel="noreferrer"><Github size={20} /></a>
          <a href="#" target="_blank" rel="noreferrer"><Instagram size={20} /></a>
        </div>
      </aside>
      
      {/* Overlay for clicking outside */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
    </>
  );
}
