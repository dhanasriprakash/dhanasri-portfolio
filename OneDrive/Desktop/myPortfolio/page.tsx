'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const navRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  // sticky nav border on scroll
  useEffect(() => {
    const onScroll = () => {
      if (navRef.current) {
        navRef.current.classList.toggle('scrolled', window.scrollY > 40);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // scroll-reveal observer
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('.obs').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // click-to-copy phone
  const copyPhone = () => {
    const num = '6382340580';
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(num).then(done).catch(() => fallback(num, done));
    } else {
      fallback(num, done);
    }
  };

  const fallback = (text: string, cb: () => void) => {
    const t = document.createElement('textarea');
    t.value = text;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand('copy');
      cb();
    } catch {}
    document.body.removeChild(t);
  };

  return (
    <>
      <nav id="nav" ref={navRef}>
        <div className="nav-in">
          <a href="#top" className="logo">
            DHANASRI<b>.</b>PS
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top">
        <div className="hero-glow"></div>
        <div className="hero-glow two"></div>
        <div className="wrap">
          <div className="avail reveal" style={{ animationDelay: '.05s' }}>
            <span className="pulse"></span>Open to opportunities · Available immediately
          </div>
          <div className="eyebrow reveal" style={{ animationDelay: '.1s' }}>
            Frontend Engineer · Healthcare Web
          </div>
          <h1 className="reveal" style={{ animationDelay: '.25s' }}>
            Dhanasri <span className="it">P S</span>
          </h1>
          <p className="hero-sub reveal" style={{ animationDelay: '.45s' }}>
            Frontend engineer shipping production interfaces for medical imaging and radiology
            platforms. I turn complex clinical workflows — multi-modality reporting, DICOM viewers,
            real-time dictation — into{' '}
            <b style={{ color: 'var(--ink)', fontWeight: 400 }}>clean, fast, reliable</b> products
            radiologists actually rely on.
          </p>
          <div className="cta-row reveal" style={{ animationDelay: '.55s' }}>
            <a
              className="btn primary"
              href="mailto:dhanasriprakash2004@gmail.com?subject=Opportunity%20for%20Dhanasri%20P%20S&body=Hi%20Dhanasri%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20role."
            >
              Get in touch
            </a>
            <a
              className="btn ghost"
              href="https://www.linkedin.com/in/dhanasri-prakash-a59b49214"
              target="_blank"
              rel="noopener noreferrer"
            >
              View LinkedIn
            </a>
          </div>
          <div className="hero-meta reveal" style={{ animationDelay: '.6s' }}>
            <span>
              Based in<b>Tamil Nadu, India</b>
            </span>
            <span>
              Focus<b>React · Vue · TypeScript</b>
            </span>
            <span>
              Currently<b>LMImaging Pvt Ltd</b>
            </span>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <div className="sec-head obs">
            <span className="sec-num">01</span>
            <h2 className="sec-title">About</h2>
            <span className="sec-line"></span>
          </div>
          <div className="about-grid">
            <div className="obs">
              <p>
                A software engineer with around a year of experience building{' '}
                <span className="hl">responsive, user-friendly</span> web applications for the
                healthcare domain.
              </p>
              <p>
                I specialize in <span className="hl">UI development</span>, performance
                optimization, and component-based architecture — working across React, Vue,
                JavaScript and TypeScript, with a working knowledge of Node.js, Express and
                PostgreSQL on the backend.
              </p>
              <p>
                I care about clean, efficient code and the experience of the people who actually use
                what I build — radiologists, clinicians and care teams.
              </p>
            </div>
            <div className="facts obs">
              <div className="fact">
                <div className="k">Role</div>
                <div className="v">Junior Software Engineer</div>
              </div>
              <div className="fact">
                <div className="k">Education</div>
                <div className="v">B.E. Electronics &amp; Communication</div>
              </div>
              <div className="fact">
                <div className="k">Languages</div>
                <div className="v">Tamil (Native) · English (Proficient)</div>
              </div>
              <div className="fact">
                <div className="k">Strengths</div>
                <div className="v">Collaboration · Growth mindset</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <div className="sec-head obs">
            <span className="sec-num">02</span>
            <h2 className="sec-title">Toolkit</h2>
            <span className="sec-line"></span>
          </div>
          <div className="skill-cols">
            <div className="skill-card obs">
              <h3>Frontend</h3>
              <span className="chip">HTML</span>
              <span className="chip">CSS</span>
              <span className="chip">JavaScript</span>
              <span className="chip">TypeScript</span>
              <span className="chip">React.js</span>
              <span className="chip">Vue.js</span>
              <span className="chip">Redux</span>
              <span className="chip">Vuex</span>
              <span className="chip">Pinia</span>
            </div>
            <div className="skill-card obs" style={{ transitionDelay: '.1s' }}>
              <h3>Backend (Basic)</h3>
              <span className="chip">Node.js</span>
              <span className="chip">Express.js</span>
              <span className="chip">PostgreSQL</span>
              <span className="chip">REST APIs</span>
              <span className="chip">WebSockets</span>
            </div>
            <div className="skill-card obs" style={{ transitionDelay: '.2s' }}>
              <h3>Tools &amp; Domain</h3>
              <span className="chip">Git</span>
              <span className="chip">GitLab</span>
              <span className="chip">Vite</span>
              <span className="chip">DICOM / DWV</span>
              <span className="chip">TipTap</span>
              <span className="chip">Socket.IO</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <div className="sec-head obs">
            <span className="sec-num">03</span>
            <h2 className="sec-title">Selected Work</h2>
            <span className="sec-line"></span>
          </div>

          <div className="project obs">
            <div>
              <div className="p-tag">RIS · 2025</div>
              <div className="p-co">Radiology Information System</div>
            </div>
            <div>
              <h3 className="p-title">Structured Reporting Module</h3>
              <ul>
                <li>
                  Designed an end-to-end radiology reporting module with dual-mode editing —
                  structured templates and narrative — with bidirectional form-editor sync and
                  debounced auto-save.
                </li>
                <li>
                  Integrated REST APIs and WebSockets for report CRUD, workflow transitions,
                  merge-field caching, peer-review rules and real-time voice dictation playback.
                </li>
                <li>
                  Built a multi-stage workflow state machine (draft → review → approval → addendum)
                  across CT, MR, US, MG and PET-CT modalities, with version control and peer-reviewer
                  assignment.
                </li>
              </ul>
              <div className="stack">
                <span>Vue 3</span>
                <span>Pinia</span>
                <span>TipTap</span>
                <span>TypeScript</span>
                <span>WebSockets</span>
              </div>
            </div>
          </div>

          <div className="project obs">
            <div>
              <div className="p-tag">LiveMedica · 2025</div>
              <div className="p-co">Medical Imaging Platform</div>
            </div>
            <div>
              <h3 className="p-title">Flux</h3>
              <ul>
                <li>
                  Created and maintained Flux, a Vue 3 medical imaging management platform, and
                  shipped a full dark theme to improve accessibility and experience.
                </li>
                <li>
                  Built a subscription management system tracking users, controlling feature access
                  and delivering services by tier — plus seamless multi-server connections per
                  customer.
                </li>
                <li>
                  Redesigned the Dashboard and migrated AppHeader from Vuetify to native HTML/CSS to
                  cut dependency overhead; built FileStore and Mandatory Tag Settings from scratch.
                </li>
              </ul>
              <div className="stack">
                <span>Vue 3</span>
                <span>Pinia</span>
                <span>Vite</span>
                <span>Axios</span>
                <span>Socket.IO</span>
                <span>DWV</span>
                <span>Node/Express</span>
                <span>PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="wrap">
          <div className="sec-head obs">
            <span className="sec-num">04</span>
            <h2 className="sec-title">Experience</h2>
            <span className="sec-line"></span>
          </div>
          <div className="xp obs">
            <div className="dot"></div>
            <div>
              <h3>Junior Software Engineer</h3>
              <div className="role-meta">
                LMImaging (India) Pvt Ltd · May 2025 – Present · Chennai, India
              </div>
              <ul>
                <li>
                  Engineered full-stack features for healthcare web apps, improving workflow,
                  usability and system performance.
                </li>
                <li>
                  Built reusable UI components and modular interfaces to speed up feature delivery
                  and keep design consistent.
                </li>
                <li>
                  Integrated RESTful APIs with the frontend to manage patient and medical data
                  efficiently.
                </li>
                <li>
                  Collaborated closely with UX/UI designers and QA teams to deliver healthcare
                  projects reliably.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="wrap obs">
          <h2>
            Let&apos;s build something <span className="it">clean</span>.
          </h2>
          <p
            style={{
              color: 'var(--muted)',
              maxWidth: '520px',
              margin: '0 auto 14px',
              fontSize: '1.1rem',
            }}
          >
            I&apos;m ready to start and quick to ramp up. Reach out — I reply fast.
          </p>
          <a
            className="mail"
            href="mailto:dhanasriprakash2004@gmail.com?subject=Opportunity%20for%20Dhanasri%20P%20S"
          >
            dhanasriprakash2004@gmail.com
          </a>

          <div className="contact-cards">
            <a
              className="cc"
              href="mailto:dhanasriprakash2004@gmail.com?subject=Opportunity%20for%20Dhanasri%20P%20S&body=Hi%20Dhanasri%2C%0A%0AI%27d%20like%20to%20talk%20about%20a%20role."
            >
              <div className="cc-k">Email</div>
              <div className="cc-v">dhanasriprakash2004@gmail.com</div>
              <div className="cc-act">→ Open mail app</div>
            </a>
            <div
              className={`cc${copied ? ' copied' : ''}`}
              role="button"
              tabIndex={0}
              onClick={copyPhone}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  copyPhone();
                }
              }}
            >
              <div className="cc-k">Phone</div>
              <div className="cc-v">+91 63823 40580</div>
              <div className="cc-act">{copied ? '✓ Copied!' : '→ Click to copy'}</div>
            </div>
            <a
              className="cc"
              href="https://www.linkedin.com/in/dhanasri-prakash-a59b49214"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="cc-k">LinkedIn</div>
              <div className="cc-v">dhanasri-prakash</div>
              <div className="cc-act">→ View profile</div>
            </a>
          </div>

          <div className="socials">
            <a
              href="https://www.linkedin.com/in/dhanasri-prakash-a59b49214"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:dhanasriprakash2004@gmail.com">Email</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </section>

      <footer>
        © 2026 Dhanasri P S — Frontend Engineer · Komarapalayam, Namakkal, Tamil Nadu
      </footer>
    </>
  );
}
