import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../components/Projects/projectsData.js';
import { useCursorHandlers } from '../context/CursorContext.jsx';
import './project-detail.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const backCursor = useCursorHandlers('write', 'BACK');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project
      ? `${project.title} | Vishwas Vijayabaskar`
      : 'Not found | Vishwas Vijayabaskar';
  }, [slug, project]);

  if (!project) {
    return (
      <main className="project-detail">
        <div className="project-detail__inner container">
          <h1 className="project-detail__title display">Project not found</h1>
          <Link to="/" className="project-detail__back mono" {...backCursor}>
            ← Back
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main
      className="project-detail"
      style={{ '--project-accent': project.accent }}
    >
      <div className="project-detail__inner container">
        <Link to="/" className="project-detail__back mono" {...backCursor}>
          ← Back
        </Link>

        <header className="project-detail__head">
          <div className="project-detail__meta mono">
            <span>{project.year}</span>
            <span>{project.role}</span>
          </div>
          <h1 className="project-detail__title display">{project.title}</h1>
          <p className="project-detail__subtitle display">{project.subtitle}</p>
        </header>

        <section className="project-detail__hero">
          <p className="project-detail__blurb">{project.blurb}</p>
        </section>

        <section className="project-detail__stack-block">
          <h2 className="project-detail__sec-title mono">Stack</h2>
          <ul className="project-detail__stack">
            {project.stack.map((s) => (
              <li key={s} className="project-detail__chip mono">
                {s}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
