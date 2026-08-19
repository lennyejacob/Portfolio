import Reveal from "../../components/Reveal";

export const metadata = { title: "Contact — Lenny Elizabeth Jacob" };

export default function ContactPage() {
  return (
    <section className="contact">
      <Reveal as="div" className="contact-head">
        <h1>Let&apos;s Work Together</h1>
        <p>
          I&apos;m currently open to internships, freelance projects, and new
          opportunities. Let&apos;s build something worth showing.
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
              <div className="sm-1">LENNY.DEV</div>
              <div className="sm-2">Full-Stack Developer</div>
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
  );
}
