"use client";

import { useState, useMemo } from "react";
import ProjectCard from "./ProjectCard";

const CATEGORIES = ["All", "Web", "Games", "Utilities"];

export default function ProjectFilter({ projects }) {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(
    () =>
      category === "All"
        ? projects
        : projects.filter((p) => p.category === category),
    [projects, category]
  );

  return (
    <div>
      <div className="filter-bar">
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="filter-count">
          {filtered.length} project{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="proj-grid">
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            poster={project.poster}
            num={project.num}
            github={project.github}
          />
        ))}
      </div>
    </div>
  );
}
