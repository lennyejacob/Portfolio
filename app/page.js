import Link from "next/link";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="topbar">
          <div>
            <div className="role-tag">Developer</div>
            <div className="sub-tag">MCA Student &amp; Creative Director</div>
          </div>
          <div className="avail">
            Open to Opportunities <span className="spark">&#10022;</span>
          </div>
        </div>

        <div className="giant-word">PORTFOLIO</div>

        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-left">
              <p className="hello">Hello, I&apos;m</p>
              <h1 className="hero-name">
                LENNY
                <br />
                JACOB
              </h1>
              <p className="hero-role">Full-Stack Developer &amp; Storyteller</p>
              <p className="hero-desc">
                I build clean, functional web projects and bring the same eye
                for narrative from the stage into the code editor — from
                full-stack apps to typing games, one script at a time.
              </p>
              <div className="hero-loc">
                <span className="dot" /> Based in Bengaluru, India
              </div>
            </div>

            <div className="hero-portrait">
              <img src="/images/portrait.png" alt="Portrait of Lenny Elizabeth Jacob" />
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="num">5+</span>
                <span className="lbl">Projects Built</span>
              </div>
              <div className="stat">
                <span className="num">6+</span>
                <span className="lbl">Certifications Earned</span>
              </div>
              <div className="stat">
                <span className="num">3+</span>
                <span className="lbl">Leadership Roles Held</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="wrap">
          <Reveal as="div" className="sec-head">
            <h2>Selected Projects</h2>
            <Link className="view-all" href="/projects">
              View All Projects &rarr;
            </Link>
          </Reveal>
          <div className="proj-grid">
            <Reveal
              as="a"
              className="proj-card"
              href="https://github.com/lennyejacob/PixelPing"
              target="_blank"
              rel="noopener"
            >
              <div className="proj-poster p1">
                <h3>
                  PIXEL<span>PING</span>
                </h3>
              </div>
              <div className="proj-meta">
                <div className="pm-left">
                  <span className="pm-num">01</span>
                  <div>
                    <div className="pm-title">PixelPing</div>
                    <div className="pm-cat">Messaging Website</div>
                  </div>
                </div>
                <span className="pm-arrow">&rarr;</span>
              </div>
            </Reveal>
            <Reveal
              as="a"
              className="proj-card"
              href="https://github.com/lennyejacob/SecondStitch"
              target="_blank"
              rel="noopener"
            >
              <div className="proj-poster p2">
                <h3>
                  Second
                  <br />
                  Stitch
                </h3>
              </div>
              <div className="proj-meta">
                <div className="pm-left">
                  <span className="pm-num">02</span>
                  <div>
                    <div className="pm-title">SecondStitch</div>
                    <div className="pm-cat">Thrift Store</div>
                  </div>
                </div>
                <span className="pm-arrow">&rarr;</span>
              </div>
            </Reveal>
            <Reveal
              as="a"
              className="proj-card"
              href="https://github.com/lennyejacob/dollz.exe"
              target="_blank"
              rel="noopener"
            >
              <div className="proj-poster p3">
                <h3>
                  DOLLZ
                  <br />
                  .EXE
                </h3>
              </div>
              <div className="proj-meta">
                <div className="pm-left">
                  <span className="pm-num">03</span>
                  <div>
                    <div className="pm-title">dollz.exe</div>
                    <div className="pm-cat">Fashion Game</div>
                  </div>
                </div>
                <span className="pm-arrow">&rarr;</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="triptych">
        <Reveal as="div" className="tri-col edu">
          <h2 className="tri-label">Education &amp; Skills</h2>
          <span className="kicker">Education</span>
          <div className="edu-item">
            <h4>Master of Computer Application</h4>
            <span className="edu-yr">2026 — Present</span>
            <div className="edu-place">Christ University</div>
          </div>
          <div className="edu-item">
            <h4>Bachelor of Computer Application</h4>
            <span className="edu-yr">2023 — 2026</span>
            <div className="edu-place">New Horizon College</div>
          </div>
          <span className="kicker" style={{ marginTop: "12px" }}>
            Skills
          </span>
          <div className="skill-grid">
            <span className="chip">C Programming</span>
            <span className="chip">Python</span>
            <span className="chip">R Programming</span>
            <span className="chip">HTML / CSS</span>
            <span className="chip">VS Code</span>
            <span className="chip">Video Editing</span>
            <span className="chip">Canva</span>
            <span className="chip">MS Office</span>
          </div>
        </Reveal>

        <Reveal as="div" className="tri-col process">
          <h2 className="tri-label">Work Process</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <div>
                <h4>Discover</h4>
                <p>
                  Understanding the problem, the user, and what the project
                  actually needs to do.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <div>
                <h4>Plan</h4>
                <p>
                  Mapping the structure — pages, data, and logic — before
                  writing a line of code.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <div>
                <h4>Design</h4>
                <p>
                  Sketching the interface with the same care I&apos;d give a
                  stage set — clear and purposeful.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <div>
                <h4>Develop</h4>
                <p>Building it out, feature by feature, and testing as I go.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">05</div>
              <div>
                <h4>Deliver</h4>
                <p>Polishing the details and shipping something I&apos;d stand behind.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal as="div" className="tri-col quote-panel">
          <div>
            <span className="quote-mark">&ldquo;</span>
            <p className="quote-text">
              Every project is just a script waiting to be directed — code
              included.
            </p>
            <p className="quote-sig">Lenny</p>
          </div>
          <div className="quote-cta">
            <p>
              LET&apos;S CREATE
              <br />
              SOMETHING TOGETHER
            </p>
            <span className="spark">&#10022;</span>
          </div>
        </Reveal>
      </section>

      <section className="contact" id="contact">
        <Reveal as="div" className="contact-head">
          <h2>Let&apos;s Work Together</h2>
          <p>
            I&apos;m currently open to internships, freelance projects, and
            new opportunities. Let&apos;s build something worth showing.
          </p>
          <div className="avail-badge">
            <span className="arrow-circle">&rarr;</span> Available for
            Opportunities
          </div>
        </Reveal>

        <Reveal as="div" className="contact-list">
          <div className="c-item">
            <span className="c-icon">&#9993;</span>
            <a href="mailto:lennyejacob@gmail.com">lennyejacob@gmail.com</a>
          </div>
          <div className="c-item">
            <span className="c-icon">&#128279;</span>
            <a href="https://github.com/lennyejacob" target="_blank" rel="noopener">
              github.com/lennyejacob
            </a>
          </div>
          <div className="c-item">
            <span className="c-icon">&#9742;</span>
            <a href="tel:+919845108903">+91 98451 08903</a>
          </div>
          <div className="c-item">
            <span className="c-icon">&#128205;</span>
            <span>Marathahalli, Bangalore, 560037</span>
          </div>
        </Reveal>

        <Reveal as="div" className="laptop-wrap">
          <div className="laptop">
            <div className="screen">
              <div className="screen-top">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="screen-mid">
                <div className="sm-1">lenny.exe</div>
                <div className="sm-2">Developer</div>
                <div className="screen-bars">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
            <div className="base"></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
