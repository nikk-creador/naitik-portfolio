import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { EDUCATION, ROLE_ITEMS } from "../../data/Home";
import ScrollReveal from "../common/ScrollReveal";
import { ProjectIndex } from "./Projects";
import HeroWork from "./HeroWork";
import Toolkit from "./Toolkit";
import WritingIndex from "./WritingIndex";

const MotionLink = motion(Link);

function Home() {
  const reducedMotion = useReducedMotion();
  const buttonMotion = reducedMotion ? {} : { whileHover: { y: -3 }, whileTap: { y: 0, scale: .97 } };
  const about = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutProgress } = useScroll({ target: about, offset: ["start end", "end start"] });

  return (
    <>
      <section id="hero" className="hero" aria-labelledby="hero-title">
        <div className="frame hero-grid">
          <div className="hero-identity">
            <h1 id="hero-title" aria-label="Naitik">
              {Array.from("Naitik", (letter, index) => (
                <span key={index} aria-hidden="true" style={{ animationDelay: `${index * 45}ms` }}>{letter}</span>
              ))}
            </h1>
            <p className="hero-role">Full-stack software engineer</p>
            <div className="hero-caption">
              <p>I build web and mobile products that connect the interface to the systems behind payments, orders, and ERP data.</p>
              <p className="hero-availability">Open to co-ops in software engineering and related technical fields</p>
              <div className="hero-actions">
                <MotionLink className="action" to="/#works" {...buttonMotion}>Explore my work</MotionLink>
                <motion.a className="action action-secondary" href={`${import.meta.env.BASE_URL}Naitik_Bhavsar_Resume.pdf`} {...buttonMotion}>View résumé</motion.a>
                <Link className="hero-contact" to="/#contact">Get in touch</Link>
              </div>
            </div>
          </div>
          <HeroWork />
        </div>
      </section>

      <ProjectIndex />

      <section ref={about} id="about" className="section about" aria-labelledby="about-title">
        <div className="frame about-stage">
          <h2 className="label" id="about-title">About me</h2>
          <ScrollReveal progress={aboutProgress} range={[.12, .47]}>
            <p className="about-statement">I like working on features where the details matter.</p>
          </ScrollReveal>
          <ScrollReveal progress={aboutProgress} range={[.28, .6]}>
            <div className="about-note">
              <p>What I enjoy about full-stack development is following a feature all the way through. I think about what someone is trying to do, what rules the software needs to follow, and what happens when something goes wrong.</p>
              <p>I’m pursuing an MSc in Computer Science at Lakehead University and exploring co-ops in software development, systems integration, and enterprise applications. I’d like to take ownership of a piece of work and learn how the team designs, reviews, and delivers it.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="experience" className="frame section chapter" aria-labelledby="experience-title">
        <div className="chapter-heading"><ScrollReveal className="section-heading"><h2 id="experience-title">Experience</h2></ScrollReveal></div>
        <div className="chapter-content">
          <ol className="timeline">
            {ROLE_ITEMS.map(role => (
              <li className="role" key={role.company}>
                <p className="role-date">{role.timeline}</p>
                <ScrollReveal>
                  <p className="label">{role.company}</p>
                  <h3>{role.title}</h3>
                  <p>{role.summary}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
          <ScrollReveal className="education">
            <h3>Education</h3>
            {EDUCATION.map(item => (
              <div className="education-item" key={item.school}>
                <strong>{item.school}</strong>
                <p>{item.degree}</p>
                <p className="role-date">{item.timeline}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section id="services" className="section toolkit" aria-labelledby="toolkit-title">
        <div className="frame chapter">
          <div className="chapter-heading"><ScrollReveal className="section-heading"><h2 id="toolkit-title">Toolkit</h2></ScrollReveal></div>
          <div className="chapter-content"><Toolkit /></div>
        </div>
      </section>

      <WritingIndex />
    </>
  );
}

export default Home;
