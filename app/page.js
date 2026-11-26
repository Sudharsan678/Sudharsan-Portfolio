import Image from 'next/image';
import Reveal from '../components/Reveal';
import InquiryForm from '../components/InquiryForm';
import { stats, experience, projects, skills, certs } from '../lib/data';
import profilePic from './src/assets/images/profile-transparent.png';

export default function Home() {
  return (
    <>
      <nav>
        <a className="nav-logo" href="#">SS</a>
        <div className="nav-actions">
          <ul className="nav-links">
            {['experience', 'projects', 'skills', 'contact'].map((s) => (
              <li key={s}><a href={`#${s}`}>{s}</a></li>
            ))}
          </ul>
          <a className="nav-resume" href="/Sudharsan_Frontend_Engineer_Resume.pdf" download>
            Download My Resume
          </a>
        </div>
      </nav>

      <section id="hero">
        <div className="hero-grid-bg" /><div className="hero-glow" />
        <div className="hero-inner">
          <div>
            <div className="hero-badge">Available for opportunities</div>
            <h1 className="hero-name">Sudharsan<br /><span>S.</span></h1>
            <p className="hero-tagline">Frontend Developer with 4+ years building production-grade React &amp; TypeScript web apps for SaaS, B2B operations, and eCommerce platforms — pixel-perfect, fast, and accessible.</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#projects" className="btn btn-ghost">View Projects</a>
            </div>
            <div className="hero-stats">
              {stats.map(([n, l]) => (
                <div key={l}><div className="stat-num">{n}</div><div className="stat-label">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="hero-photo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Image
              className="hero-photo"
              src={profilePic}
              alt="Sudharsan S — Frontend Developer"
            />
            <span className="hero-photo-label">Sudharsan S · Chennai, India</span>
          </div>
        </div>
      </section>

      <div className="divider" />
      <section id="experience">
        <div className="section-label">Career</div>
        <h2 className="section-title">Experience</h2>
        {experience.map((e) => (
          <Reveal key={e.role} className="exp-card">
            <div className="exp-header">
              <div className="exp-role">{e.role} {e.sub && <span className="sub">{e.sub}</span>}</div>
              <div className="exp-date">{e.date}</div>
            </div>
            <div className="exp-company">{e.company}</div>
            <ul className="exp-list">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        ))}
      </section>

      <div className="divider" />
      <section id="projects">
        <div className="section-label">Work</div>
        <h2 className="section-title">Key Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <Reveal key={p.name} className="project-card">
              <div className="project-year">{p.year}</div>
              <div className="project-name">{p.name}</div>
              <div className="project-tech">{p.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-metric">
                {p.metrics.map(([v, l]) => (
                  <div className="metric" key={l}><span className="metric-val">{v}</span><span className="metric-label">{l}</span></div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="divider" />
      <section id="skills">
        <div className="section-label">Toolkit</div>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map(([title, tags]) => (
            <Reveal key={title} className="skill-group">
              <div className="skill-group-title">{title}</div>
              <div className="skill-tags">{tags.map((t) => <span key={t} className="skill-tag">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="divider" />
      <section id="education">
        <div className="section-label">Background</div>
        <h2 className="section-title">Education</h2>
        <Reveal className="exp-card">
          <div className="exp-header">
            <div className="exp-role">B.E. Electronics &amp; Communication Engineering</div>
            <div className="exp-date">2019 – 2023</div>
          </div>
          <div className="exp-company">Sri Shakthi Institute of Engineering and Technology</div>
          <p className="edu-note">Transitioned into web development through self-directed learning and professional practice — specializing in WordPress, PHP, React.js, and modern frontend performance engineering.</p>
        </Reveal>
      </section>

      <div className="divider" />
      <section id="certifications">
        <div className="section-label">Learning</div>
        <h2 className="section-title">Certifications</h2>
        <div className="cert-grid">
          {certs.map(([icon, title, issuer, year]) => (
            <Reveal key={title} className="cert-card">
              <div className="cert-icon">{icon}</div>
              <div><div className="cert-title">{title}</div><div className="cert-issuer">{issuer}</div><div className="cert-year">{year}</div></div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="divider" />
      <section id="contact">
        <div className="section-label">Let&apos;s Connect</div>
        <h2 className="section-title">Got a project?<br /><em>Let&apos;s build it.</em></h2>
        <p className="contact-sub">Available for freelance projects, full-time roles, and interesting collaborations.</p>
        <InquiryForm />
        <div className="contact-links">
          <a href="mailto:sudharsanvsr@gmail.com" className="contact-link">sudharsanvsr@gmail.com</a>
          <a href="tel:+916385828133" className="contact-link">+91 63858 28133</a>
          <a href="https://www.linkedin.com/in/sudharsan-s-749195222/" target="_blank" rel="noreferrer" className="contact-link">LinkedIn — Sudharsan.S</a>
          <a href="https://github.com/Sudharsan678" target="_blank" rel="noreferrer" className="contact-link">GitHub — Sudharsan</a>
        </div>
      </section>

      <footer>
        <p>© 2026 Sudharsan S. All rights reserved.</p>
        <p>Built with ♥ in Chennai</p>
      </footer>
    </>
  );
}
