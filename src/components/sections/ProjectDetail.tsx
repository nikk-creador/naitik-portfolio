import { Link, useParams } from "react-router-dom";
import { FEATURED_WORK } from "../../data/Home";
import ScrollReveal from "../common/ScrollReveal";
import { ProjectArtwork } from "./ProjectArtwork";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = FEATURED_WORK.findIndex(project => project.slug === slug);
  const project = FEATURED_WORK[index];
  if (!project) {
    return <section className="frame section article"><h1>Project not found</h1><Link to="/#works">Back to selected work</Link></section>;
  }
  const next = FEATURED_WORK[(index + 1) % FEATURED_WORK.length];
  const artwork = <ProjectArtwork project={project} caseStudy />;

  return (
    <article className="frame section case-study">
      <Link to="/#works">Back to selected work</Link>
      <ScrollReveal className="case-heading" range={[.04, .38]}>
        <p className="label">{project.category}</p>
        <h1>{project.title}</h1>
      </ScrollReveal>
      <ScrollReveal artwork range={[.06, .55]}>
        {project.reel ? (
          <a className="case-reel" href={project.reel.href} aria-label={`Watch on Instagram · ${project.title} reel`}>
            {artwork}
            <span className="case-reel-label">Watch on Instagram</span>
          </a>
        ) : artwork}
      </ScrollReveal>
      <div className="case-copy">
        <ScrollReveal><h2>{project.details ? "Overview" : "What I built"}</h2></ScrollReveal>
        <ScrollReveal range={[.13, .48]}>
          <p>{project.desc}</p>
          {!project.details && <p>{project.story}</p>}
          <ul className="tags" aria-label="Technologies">
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </ScrollReveal>
      </div>
      {project.details?.sections.map(section => (
        <section className="case-copy case-section" key={section.title}>
          <ScrollReveal><h2>{section.title}</h2></ScrollReveal>
          <ScrollReveal range={[.13, .48]}><p>{section.text}</p></ScrollReveal>
        </section>
      ))}
      {project.details && (
        <section className="case-copy case-section">
          <ScrollReveal><h2>{project.details.workflowTitle}</h2></ScrollReveal>
          <ol className="case-workflow">
            {project.details.workflow.map(step => (
              <li key={step.label}>
                <ScrollReveal>
                  <h3>{step.label}</h3>
                  <p>{step.text}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </section>
      )}
      {project.reel && project.photos?.[0] && (
        <ScrollReveal className="case-screenshot" artwork>
          <figure>
            <img {...project.photos[0]} loading="lazy" decoding="async" />
            <figcaption>BuddyBot’s revenue-query example, published by SixPatterns.</figcaption>
          </figure>
        </ScrollReveal>
      )}
      {project.links && (
        <section className="case-copy case-section">
          <ScrollReveal><h2>Product and references</h2></ScrollReveal>
          <ScrollReveal>
            <ul className="case-links">
              {project.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
            </ul>
          </ScrollReveal>
        </section>
      )}
      <ScrollReveal>
        <Link className="post-link" to={`/work/${next.slug}`}><strong>{next.title}</strong><span className="label">Next project</span></Link>
      </ScrollReveal>
    </article>
  );
}
