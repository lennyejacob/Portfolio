import Reveal from "../../components/Reveal";
import ProjectFilter from "../../components/ProjectFilter";
import { projectsData } from "../../data/projects";

export const metadata = { title: "Projects — Lenny Elizabeth Jacob" };

// Server Component: uses local project data for interactive filtering.
export default function ProjectsPage() {
  const projects = projectsData;

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h1>My Projects</h1>
          <a
            className="view-all"
            href="https://github.com/lennyejacob"
            target="_blank"
            rel="noopener"
          >
            GitHub Profile &rarr;
          </a>
        </Reveal>

        {/* Client Component: "use client" + useState for the category filter */}
        <ProjectFilter projects={projects} />
      </div>
    </section>
  );
}
