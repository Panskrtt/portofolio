import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { profile, about, projects, skills, education } from './data.js'

function Section({ id, title, eyebrow, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <Reveal as="h2" className="section-title reveal-left">{title}</Reveal>
      </div>
      <div className="section-content">{children}</div>
    </section>
  )
}

function ToolIcon({ name }) {
  if (name === 'Git') {
    return (
      <svg className="git-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 4v5l8 6v5M16 4v4M8 9v11" />
        <circle cx="8" cy="4" r="2" />
        <circle cx="16" cy="4" r="2" />
        <circle cx="8" cy="20" r="2" />
        <circle cx="16" cy="20" r="2" />
      </svg>
    )
  }
  if (name === 'GitHub') {
    return (
      <svg className="github-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.7-1.4-2.3-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
      </svg>
    )
  }
  if (name === 'Vite') {
    return (
      <svg className="vite-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m22 4-10 18L9.5 14 2 11.5 22 4Z" />
        <path className="vite-bolt" d="m14 3-5 9h4l-1 7 6-10h-4l1-6Z" />
      </svg>
    )
  }
  if (name === 'Figma') {
    return (
      <svg className="figma-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path className="figma-red" d="M8 2h4v6H8a3 3 0 1 1 0-6Z" />
        <path className="figma-purple" d="M12 2h4a3 3 0 1 1 0 6h-4V2Z" />
        <path className="figma-blue" d="M12 8h4a3 3 0 1 1 0 6h-4V8Z" />
        <path className="figma-green" d="M8 8h4v6H8a3 3 0 1 1 0-6Z" />
        <path className="figma-orange" d="M8 14h4v4a3 3 0 1 1-4-2.8V14Z" />
      </svg>
    )
  }
  return null
}

const skillMarks = {
  JavaScript: ['JS', '#f7df1e', '#292929'],
  PHP: ['php', '#777bb4', '#ffffff'],
  HTML: ['5', '#e34f26', '#ffffff'],
  CSS: ['3', '#1572b6', '#ffffff'],
  Laravel: ['L', '#ff2d20', '#ffffff'],
  'React.js': ['⚛', '#20232a', '#61dafb'],
  'Tailwind CSS': ['TW', '#06b6d4', '#ffffff'],
  'Node.js': ['N', '#5fa04e', '#ffffff'],
  MySQL: ['SQL', '#4479a1', '#ffffff'],
  'Responsive Web Design': ['RWD', '#284a3c', '#ffffff'],
}

function SkillIcon({ name }) {
  if (['Git', 'GitHub', 'Vite', 'Figma'].includes(name)) {
    return <ToolIcon name={name} />
  }

  const [label, background, color] = skillMarks[name] ?? [name.slice(0, 2).toUpperCase(), '#65716a', '#ffffff']
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="6" fill={background} />
      <text x="12" y="12.5" fill={color} textAnchor="middle" dominantBaseline="central" fontFamily="Arial, sans-serif" fontSize={label.length > 2 ? '6.5' : '9'} fontWeight="700">
        {label}
      </text>
    </svg>
  )
}

function ProjectPreview({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className={`project-preview preview-${index + 1}`}>
      {!imageFailed ? (
        <img
          src={project.image}
          alt={`Screenshot ${project.title}`}
          loading="eager"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="preview-placeholder" aria-label={`Slot screenshot untuk ${project.title}`}>
          <div className="preview-window">
            <div className="preview-window-bar">
              <span /><span /><span />
              <i />
            </div>
            <div className="preview-window-content">
              <div className="preview-sidebar"><b /><b /><b /><b /></div>
              <div className="preview-main">
                <span className="preview-kicker">{project.title}</span>
                <strong>{index === 0 ? 'Kelola antrean dengan mudah.' : index === 1 ? 'Kenali pola pelanggan.' : 'Jelajahi Bali lebih cerdas.'}</strong>
                <div className="preview-shapes">
                  <i /><i /><i />
                </div>
              </div>
            </div>
          </div>
          <span className="preview-note">Tambah screenshot</span>
        </div>
      )}
      <span className="project-index">0{index + 1}</span>
    </div>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Kembali ke atas">
          <span className="brand-mark">S</span>
          <span>Surya<span className="brand-period">.</span></span>
        </a>
        <nav aria-label="Navigasi utama" className="main-nav">
          <a href="#tentang">Tentang</a>
          <a href="#project">Project</a>
          <a href="#skills">Keahlian</a>
          <a href="#pendidikan">Pendidikan</a>
          <a href="#kontak" className="nav-contact">Hubungi saya <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <Reveal className="availability">
              <span className="availability-dot" />
              Mahasiswa Informatika · Universitas Udayana
            </Reveal>
            <Reveal as="h1" delay={80} className="hero-title">
              {profile.nameLines.map((line, index) => (
                <span key={line} className={index === profile.nameLines.length - 1 ? 'hero-title-accent' : ''}>
                  {line}{index < profile.nameLines.length - 1 && <br />}
                </span>
              ))}
            </Reveal>
            <Reveal delay={180} className="hero-bottom">
              <p>{profile.intro}</p>
              <div className="hero-actions">
                <a href="#project" className="button button-primary">Lihat project <span aria-hidden="true">↓</span></a>
                <a href={profile.cv} download className="button button-quiet">Unduh CV <span aria-hidden="true">↗</span></a>
              </div>
            </Reveal>
          </div>
        </section>

        <Section id="tentang" title="Sedikit tentang saya" eyebrow="01 / PROFIL">
          <div className="about-copy">
            {about.map((paragraph, index) => (
              <Reveal as="p" key={index} delay={index * 100}>{paragraph}</Reveal>
            ))}
          </div>
        </Section>

        <Section id="project" title="Project Terbaru" eyebrow="02 / PROJECT" className="projects-section">
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal as="article" key={project.title} delay={index * 100} className="project-card">
                <ProjectPreview project={project} index={index} />
                <div className="project-card-body">
                  <p className="project-meta">{project.meta}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.desc}</p>
                  <ul className="project-stack" aria-label="Teknologi yang digunakan">
                    {project.stack.split(', ').map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.repo && (
                    <a className="project-repo" href={project.repo} target="_blank" rel="noreferrer">
                      Lihat di GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Yang saya gunakan" eyebrow="03 / KEAHLIAN">
          <div className="skills-grid">
            {skills.map(([group, items], index) => (
              <Reveal as="article" key={group} delay={index * 70} className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-card-number">0{index + 1}</span>
                  <span className="skill-card-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{group}</h3>
                <ul>
                  {items.split(', ').map((item) => (
                    <li key={item}>
                      <SkillIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="pendidikan" title="Tempat saya belajar" eyebrow="04 / PENDIDIKAN">
          <div className="education-list">
            {education.map((item) => (
              <Reveal key={item.school} className="education-item">
                <p className="education-period">{item.period}</p>
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <section id="kontak" className="contact-section">
          <Reveal>
            <p className="eyebrow">05 / KONTAK</p>
            <h2>Ada ide menarik?<br /><span>Mari ngobrol.</span></h2>
            <p className="contact-intro">Terbuka untuk kesempatan magang, project, dan kolaborasi baru.</p>
            <a href={`mailto:${profile.email}`} className="contact-email">{profile.email} <span aria-hidden="true">↗</span></a>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#top" className="brand"><span className="brand-mark">S</span><span>Surya<span className="brand-period">.</span></span></a>
        <p>Dibuat dengan rasa ingin tahu <span aria-hidden="true">✳</span> © {new Date().getFullYear()} Pande Kadek Surya Dwi Saputra</p>
        <a href="#top" className="back-to-top">Kembali ke atas ↑</a>
      </footer>
    </div>
  )
}
