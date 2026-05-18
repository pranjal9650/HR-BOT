import { useState, useEffect } from 'react';
import './App.css';

const chatMessages = [
  { from: 'bot', text: 'Hi! I\'m your HR Bot. Ready to begin?' },
  { from: 'user', text: 'Yes, let\'s start the interview!' },
  { from: 'bot', text: 'Great! Tell me about yourself and your experience.' },
  { from: 'user', text: 'I have 3 years in full-stack development...' },
  { from: 'bot', text: 'Impressive! What\'s your biggest achievement?' },
];

function ChatWidget() {
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    chatMessages.forEach((_, i) => {
      setTimeout(() => setVisible(prev => [...prev, i]), i * 900 + 300);
    });
  }, []);

  return (
    <div className="chat-widget">
      <div className="chat-header">
        <span className="chat-dot online" />
        <span className="chat-title">HR Bot — Live Interview</span>
        <span className="chat-badge">AI Powered</span>
      </div>
      <div className="chat-body">
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={`chat-bubble ${msg.from} ${visible.includes(i) ? 'show' : ''}`}
          >
            {msg.from === 'bot' && <span className="avatar">HR</span>}
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <div className="chat-footer">
        <input placeholder="Type your answer..." readOnly />
        <button className="send-btn">&#9658;</button>
      </div>
    </div>
  );
}

const features = [
  {
    icon: '🤖',
    title: 'AI-Driven Questions',
    desc: 'Adaptive questions tailored to the role and candidate profile in real time.',
  },
  {
    icon: '📊',
    title: 'Instant Scoring',
    desc: 'Candidates are scored automatically with detailed performance breakdowns.',
  },
  {
    icon: '🔒',
    title: 'Bias-Free Screening',
    desc: 'Standardized interviews eliminate unconscious bias from early-stage hiring.',
  },
  {
    icon: '📋',
    title: 'Smart Reports',
    desc: 'Get structured PDF reports with summaries, scores, and hiring recommendations.',
  },
  {
    icon: '⚡',
    title: 'Fast & Scalable',
    desc: 'Interview hundreds of candidates simultaneously without extra resources.',
  },
  {
    icon: '🔗',
    title: 'Easy Integration',
    desc: 'Connect to your ATS, Slack, or email workflow with one-click integrations.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Post the Role',
    desc: 'Define job requirements, skills, and interview preferences in minutes.',
  },
  {
    num: '02',
    title: 'Bot Interviews',
    desc: 'HR Bot conducts intelligent, conversational interviews with every candidate.',
  },
  {
    num: '03',
    title: 'Review & Hire',
    desc: 'Get ranked results, insights, and hire the best talent confidently.',
  },
];

const stats = [
  { value: '10x', label: 'Faster Screening' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '500+', label: 'Companies Trust Us' },
  { value: '50K+', label: 'Interviews Conducted' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo">
          <span className="logo-icon">HR</span>
          <span className="logo-text">Bot</span>
        </a>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#how" onClick={() => setMenuOpen(false)}>How It Works</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#start" className="btn btn-outline">Log In</a>
          <a href="#start" className="btn btn-primary">Get Started</a>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-bg-pattern" />
        <div className="container hero-inner">
          <div className="hero-text">
            <div className="eyebrow-pill">
              <span className="pulse-dot" /> AI Interview Platform
            </div>
            <h1>
              Hire Smarter with<br />
              <span className="highlight">AI-Powered</span><br />
              Interviews
            </h1>
            <p className="hero-sub">
              Automate screening, eliminate bias, and find top talent
              in a fraction of the time. HR Bot conducts real conversations
              and delivers actionable hiring insights.
            </p>
            <div className="hero-actions">
              <a href="#start" className="btn btn-primary btn-lg">
                Start Free Interview
              </a>
              <a href="#how" className="btn btn-ghost btn-lg">
                &#9654; Watch Demo
              </a>
            </div>
            <div className="hero-trust">
              <div className="trust-avatars">
                {['A', 'B', 'C', 'D'].map(l => (
                  <span key={l} className="avatar-chip">{l}</span>
                ))}
              </div>
              <span>Trusted by <strong>500+</strong> hiring teams</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="chat-glow" />
            <ChatWidget />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {stats.map(s => (
            <div key={s.label} className="stat-item">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section features">
        <div className="container">
          <div className="section-header">
            <span className="tag">Features</span>
            <h2>Everything you need to hire better</h2>
            <p>A complete AI interview suite built for modern HR teams.</p>
          </div>
          <div className="feature-grid">
            {features.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="section how">
        <div className="container">
          <div className="section-header">
            <span className="tag">Process</span>
            <h2>How HR Bot works</h2>
            <p>Three simple steps from job post to perfect hire.</p>
          </div>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div key={s.num} className="step-card">
                <div className="step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < steps.length - 1 && <div className="step-arrow">&#8594;</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section id="start" className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Ready to transform your hiring?</h2>
            <p>Start your first AI-powered interview today — free, no credit card required.</p>
          </div>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-white btn-lg">Start for Free</a>
            <a href="#contact" className="btn btn-outline-white btn-lg">Talk to Sales</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="container">
          <div className="section-header">
            <span className="tag">Contact</span>
            <h2>Get in touch</h2>
            <p>Have questions? Our team is ready to help you get started.</p>
          </div>
          <form className="contact-form" onSubmit={e => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Work Email" required />
            </div>
            <input type="text" placeholder="Company / Role" />
            <textarea placeholder="Tell us about your hiring needs..." rows={4} />
            <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="nav-logo">
              <span className="logo-icon">HR</span>
              <span className="logo-text">Bot</span>
            </a>
            <p>AI-powered interviews for modern hiring teams.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <strong>Product</strong>
              <a href="#features">Features</a>
              <a href="#how">How It Works</a>
              <a href="#start">Pricing</a>
            </div>
            <div className="footer-col">
              <strong>Company</strong>
              <a href="#contact">Contact</a>
              <a href="#contact">About</a>
              <a href="#contact">Careers</a>
            </div>
            <div className="footer-col">
              <strong>Legal</strong>
              <a href="#contact">Privacy</a>
              <a href="#contact">Terms</a>
              <a href="#contact">Security</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 HR Bot. All rights reserved. Built for modern hiring teams.</p>
        </div>
      </footer>
    </div>
  );
}
