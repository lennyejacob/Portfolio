import Reveal from "../../components/Reveal";

export const metadata = { title: "Skills — Lenny Elizabeth Jacob" };

const SKILLS = [
  "C Programming",
  "Python",
  "R Programming",
  "HTML / CSS",
  "VS Code",
  "Video Editing",
  "Canva",
  "MS Office",
];

export default function SkillsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h1>Skills</h1>
        </Reveal>

        <Reveal as="div">
          <span className="kicker">Programming Languages, Frameworks &amp; Tools</span>
          <div className="skill-grid">
            {SKILLS.map((skill) => (
              <span className="chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
