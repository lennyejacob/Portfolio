export default function ProjectCard({ title, description, poster, num, github }) {
  return (
    <a href={github} target="_blank" rel="noopener noreferrer" className="proj-card">
      <div className={`proj-poster ${poster}`}>
        <h3>{title}</h3>
      </div>
      <div className="proj-meta">
        <div className="pm-left">
          <span className="pm-num">{num}</span>
          <div>
            <div className="pm-title">{title}</div>
            <div className="pm-cat">{description}</div>
          </div>
        </div>
        <span className="pm-arrow">&rarr;</span>
      </div>
    </a>
  );
}
