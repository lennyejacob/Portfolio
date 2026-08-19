import Reveal from "../../components/Reveal";

export const metadata = { title: "Achievements — Lenny Elizabeth Jacob" };

const ACHIEVEMENTS = [
  {
    title: "6+ Certifications Earned",
    desc: "Certifications across full-stack development and related coursework.",
  },
  {
    title: "3+ Leadership Roles Held",
    desc: "Held leadership positions across academic and creative teams.",
  },
  {
    title: "5+ Projects Built",
    desc: "Shipped full-stack apps, games, and creative web projects.",
  },
  {
    title: "Creative Director",
    desc: "Directed stage productions, bringing the same structured storytelling into code.",
  },
];

export default function AchievementsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h1>Achievements</h1>
        </Reveal>

        <div className="ach-grid">
          {ACHIEVEMENTS.map((item) => (
            <Reveal as="div" className="ach-item" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
