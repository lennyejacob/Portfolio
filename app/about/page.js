import Reveal from "../../components/Reveal";

export const metadata = { title: "About — Lenny Elizabeth Jacob" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h1>About Me</h1>
        </Reveal>

        <Reveal as="div" className="about-grid">
          <div>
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
          </div>

          <div>
            <span className="kicker">Profile</span>
            <p>
              I&apos;m Lenny Elizabeth Jacob, a Full-Stack Developer and
              Storyteller based in Bengaluru, India. I build clean,
              functional web projects and bring the same eye for narrative
              from the stage into the code editor — from full-stack apps to
              typing games, one script at a time.
            </p>
            <p>
              As an MCA student and creative director, I move between
              structured, logical thinking and the more expressive,
              improvisational instincts theatre demands. Every project starts
              the same way: understand the problem, plan the structure,
              design with intent, build it out feature by feature, and
              polish until it&apos;s something I&apos;d stand behind.
            </p>
            <p>
              I&apos;m currently open to internships, freelance work, and new
              opportunities to build something worth showing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
