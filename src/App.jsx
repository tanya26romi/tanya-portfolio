import { useState, useEffect } from 'react'
import './index.css'

const LINKS = {
  linkedin:        'https://www.linkedin.com/in/tanya26/',
  github_personal: 'https://github.com/tanya26romi',
  github_work:     'https://github.com/tanya732',
  leetcode:        'https://leetcode.com/u/Romi26/',
  email:           'mailto:sinha.tanya26@gmail.com',
}

const NAV_LINKS = ['Experience', 'Skills', 'Projects', 'Achievements']

const EXPERIENCE = [
  {
    company: 'Okta · Auth0',
    role: 'Senior Software Engineer',
    period: 'Jul 2024 – Present',
    location: 'Bangalore',
    color: '#00ff88',
    points: [
      'Designed and built a backend framework–agnostic Authentication SDK for Auth0 from scratch with DPoP support.',
      'Engineered 30+ OAuth 2.0 and authentication features across Java and Node.js SDKs, reducing developer integration time by 30%.',
      'Investigated and resolved 25+ community-reported issues across authentication flows, concurrency handling, and token lifecycle.',
      'Actively engaged in GitHub issue resolution and open-source contributions.',
    ],
    tech: ['Java', 'Node.js', 'OAuth 2.0', 'DPoP', 'Open Source'],
  },
  {
    company: 'BharatPe',
    role: 'SDE-2',
    period: 'Dec 2022 – Jul 2024',
    location: 'Gurgaon',
    color: '#00d4ff',
    points: [
      'Integrated third-party services (GYFTR, ONDC) driving 6–8% business growth.',
      'Built UPI TPAP, Merchant Plugin, and EMI Cards from scratch combining 15–20 APIs.',
      'Implemented MDC Central Logging across microservices, reducing debugging time by 25–30%.',
      'Optimized slow-running DB queries, improving application performance by 15–20%.',
    ],
    tech: ['Spring Boot', 'MySQL', 'MongoDB', 'Kafka', 'Microservices'],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'System Engineer',
    period: 'Aug 2020 – Dec 2022',
    location: 'Pune',
    color: '#ff3cac',
    points: [
      'Fixed LDAP Authentication issues, enabling multi-user login at scale.',
      'Worked on SQL High Availability solutions, backup/recovery (Commvault), and DB creation.',
      'Managed database monitoring and performance tuning tasks.',
    ],
    tech: ['SQL', 'MongoDB', 'Spring', 'LDAP'],
  },
]

const SKILLS = {
  Languages:  ['Java', 'JavaScript', 'C'],
  Frameworks: ['Spring Boot', 'REST API', 'SOAP API', 'Kafka', 'SDK', 'React', 'OAuth 2.0'],
  Databases:  ['SQL', 'MongoDB'],
  Tools:      ['AWS', 'Linux', 'NewRelic', 'Coralogix', 'Git'],
}

const SKILL_COLORS = {
  Languages:  '#00ff88',
  Frameworks: '#00d4ff',
  Databases:  '#ffe566',
  Tools:      '#ff3cac',
}

const PROJECTS = [
  {
    name: 'Movies App',
    type: 'React',
    desc: 'Browse movies and manage a personal watchlist.',
    emoji: '🎬',
    color: '#00d4ff',
  },
  {
    name: 'RaangRoot',
    type: 'React',
    desc: 'Event planning website — wireframed and built from scratch.',
    emoji: '🎉',
    color: '#ff3cac',
  },
]

const ACHIEVEMENTS = [
  { title: 'Mini Hackathon', subtitle: 'Runner Up',       desc: 'Built an SDK Wrapper skill.',     icon: '🥈' },
  { title: 'Hackathon',      subtitle: 'Special Mention', desc: 'Solo project: Auth0 playground.', icon: '🏆' },
]

const STATS = [
  { value: '5+',  label: 'Yrs Experience' },
  { value: '30+', label: 'OAuth Features' },
  { value: '25+', label: 'Issues Resolved' },
  { value: '30%', label: 'Dev Time Saved' },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div className="root">
      <div className="bg-grid" />
      <div className="bg-blob b1" />
      <div className="bg-blob b2" />
      <div className="bg-blob b3" />

      {/* ── NAV ── */}
      <nav className={`nav ${scrolled ? 'nav-solid' : ''}`}>
        <a href="#hero" className="logo">TS<span>_</span></a>
        <div className="nav-center">
          {NAV_LINKS.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} className="navlink">{n}</a>
          ))}
        </div>
        <a href={LINKS.email} className="hire-btn">$ hire --me</a>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section id="hero" className="hero">
          <div className="hero-inner">

            {/* fake terminal prompt */}
            <div className="hero-prompt">
              <span className="prompt-path">~/tanya-sinha</span>
              <span style={{ color: 'var(--muted)' }}>❯</span>
              <span className="prompt-cmd">whoami</span>
              <span className="cursor" />
            </div>

            <h1 className="big-name">
              Tanya<br />
              <span className="accent">Sinha</span>
            </h1>

            <p className="hero-role">// Senior Software Engineer</p>

            <p className="hero-bio">
              Building authentication SDKs, APIs &amp; backend systems.
              Currently shipping open-source identity infra at{' '}
              <strong>Okta · Auth0</strong>.
            </p>

            <div className="cta-row">
              <a href={LINKS.linkedin}        target="_blank" rel="noreferrer" className="cta-primary">LinkedIn ↗</a>
              <a href={LINKS.github_personal} target="_blank" rel="noreferrer" className="cta-ghost">GitHub ↗</a>
              <a href={LINKS.github_work}     target="_blank" rel="noreferrer" className="cta-ghost">GitHub (Work) ↗</a>
              <a href={LINKS.leetcode}        target="_blank" rel="noreferrer" className="cta-ghost">LeetCode ↗</a>
            </div>

            <div className="stats">
              {STATS.map(s => (
                <div key={s.label} className="stat">
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="section">
          <SectionHead tag="// work_history" title="Experience" />
          <div className="timeline">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className="tl-row">
                <div className="tl-left">
                  <div className="tl-node" style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }} />
                  {i < EXPERIENCE.length - 1 && <div className="tl-line" />}
                </div>
                <div className="exp-card" style={{ '--card-color': exp.color }}>
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-co" style={{ color: exp.color }}>{exp.company}</p>
                    </div>
                    <div className="exp-right">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-loc">📍 {exp.location}</span>
                    </div>
                  </div>
                  <ul className="exp-list">
                    {exp.points.map((pt, j) => (
                      <li key={j}>
                        <span style={{ color: exp.color }}>▸</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="chips">
                    {exp.tech.map(t => (
                      <span key={t} className="chip"
                        style={{ color: exp.color, background: `${exp.color}14`, border: `1px solid ${exp.color}33` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="section">
          <SectionHead tag="// tech_stack" title="Skills" />
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([cat, items]) => {
              const c = SKILL_COLORS[cat]
              return (
                <div key={cat} className="skill-box">
                  <div className="skill-cat">
                    <span className="skill-dot" style={{ background: c }} />
                    <span className="skill-cat-label" style={{ color: c }}>{cat}</span>
                  </div>
                  <div className="skill-tags">
                    {items.map(item => (
                      <span key={item} className="skill-tag">{item}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="section">
          <SectionHead tag="// side_quests" title="Projects" />
          <div className="proj-grid">
            {PROJECTS.map(p => (
              <div key={p.name} className="proj-card">
                <div className="proj-glow" style={{ background: p.color }} />
                <span className="proj-emoji">{p.emoji}</span>
                <span className="proj-type" style={{ color: p.color }}>{p.type}</span>
                <h3 className="proj-name">{p.name}</h3>
                <p className="proj-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ACHIEVEMENTS ── */}
        <section id="achievements" className="section">
          <SectionHead tag="// recognition" title="Achievements" />
          <div className="ach-grid">
            {ACHIEVEMENTS.map(a => (
              <div key={a.title} className="ach-card">
                <span className="ach-icon">{a.icon}</span>
                <div>
                  <span className="ach-sub">{a.subtitle}</span>
                  <h3 className="ach-title">{a.title}</h3>
                  <p className="ach-desc">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="footer">
          <p className="footer-name">tanya_sinha.exe</p>
          <div className="footer-links">
            <a href={LINKS.email}            className="fl">Email</a> <span>·</span>
            <a href={LINKS.linkedin}  target="_blank" rel="noreferrer" className="fl">LinkedIn</a> <span>·</span>
            <a href={LINKS.github_personal} target="_blank" rel="noreferrer" className="fl">GitHub</a> <span>·</span>
            <a href={LINKS.leetcode} target="_blank" rel="noreferrer" className="fl">LeetCode</a>
          </div>
          <p className="footer-credit">// built with React · Vite · Tailwind CSS</p>
        </footer>
      </main>
    </div>
  )
}

function SectionHead({ tag, title }) {
  return (
    <div className="sec-header">
      <span className="sec-tag">{tag}</span>
      <h2 className="sec-title">{title}</h2>
    </div>
  )
}