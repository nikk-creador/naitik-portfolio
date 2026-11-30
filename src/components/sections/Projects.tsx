import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { FEATURED_WORK } from "../../data/Home";
import ScrollReveal from "../common/ScrollReveal";
import { ProjectArtwork } from "./ProjectArtwork";

type Project = (typeof FEATURED_WORK)[number];

function ProjectEntry({ project }: { project: Project }) {
  const scene = useRef<HTMLElement>(null);
  const { scrollYProgress: progress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  const reducedMotion = useReducedMotion();
  const clipPath = useTransform(progress, [.08, .62], ["inset(10% 9%)", "inset(0% 0%)"]);
  const scale = useTransform(progress, [.08, .62], [1.12, 1]);
  const copyY = useTransform(progress, [.28, .66], [34, 0]);
  const copyOpacity = useTransform(progress, [.28, .66], [.63, 1]);

  return (
    <article ref={scene} className="project-entry">
      <Link to={`/work/${project.slug}`} className="project-link" aria-labelledby={`project-${project.slug}`}>
        <motion.div className="project-visual" style={reducedMotion ? undefined : { clipPath }}>
          <motion.div className="project-zoom" style={reducedMotion ? undefined : { scale }}>
            <ProjectArtwork project={project} />
          </motion.div>
        </motion.div>
        <motion.div className="project-copy" style={reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}>
          <p className="label">{project.category}</p>
          <h3 id={`project-${project.slug}`}>{project.title}</h3>
          <p>{project.desc}</p>
          <span className="project-read">Explore project</span>
        </motion.div>
      </Link>
    </article>
  );
}

export function ProjectIndex() {
  return (
    <section id="works" className="section work" aria-labelledby="work-title">
      <div className="frame">
        <ScrollReveal className="section-heading"><h2 id="work-title">Selected work</h2></ScrollReveal>
        <div className="project-index">
          {FEATURED_WORK.map(project => <ProjectEntry key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
