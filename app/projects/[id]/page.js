import Link from "next/link";
import Reveal from "../../../components/Reveal";

async function getProject(id) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { next: { revalidate: 3600 } }
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = await getProject(id);
  return { title: project ? `${project.title} — Projects` : "Project — Not Found" };
}

export default async function ProjectDetails({ params }) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return (
      <section className="section">
        <div className="wrap">
          <h1>Project not found</h1>
          <Link className="view-all" href="/projects">
            &larr; Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h1>{project.title}</h1>
          <Link className="view-all" href="/projects">
            &larr; Back to Projects
          </Link>
        </Reveal>

        <Reveal as="div" className="ach-item" style={{ maxWidth: "640px" }}>
          <p style={{ marginTop: 0 }}>{project.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
