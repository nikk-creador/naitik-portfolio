import { useState } from "react";
import { Link } from "react-router-dom";
import { FEATURED_WORK } from "../../data/Home";

const examples = [
  {
    label: "Interfaces",
    project: "Platter Management",
    summary: "Built the floor plan and adaptive layouts for restaurant teams working across iPads and phones.",
    tools: ["React Native", "Adaptive layouts"],
    to: "/work/platter",
    action: "Explore Platter",
  },
  {
    label: "Integrations",
    project: "BuddyBot",
    summary: "Built the React chat interface for querying NetSuite in plain language, with a reported 40% reduction in manual search time.",
    tools: ["React", "OpenAI API", "NetSuite API"],
    to: "/work/buddybot",
    action: "Explore BuddyBot",
  },
  {
    label: "Business logic",
    project: "CloudLabs",
    summary: "Built SAP ABAP programs and optimized SQL queries using the SAP Data Dictionary.",
    tools: ["SAP ABAP", "SQL", "Data Dictionary"],
    to: "/#experience",
    action: "View experience",
  },
];

export default function HeroWork() {
  const [selected, setSelected] = useState(0);
  const current = examples[selected];
  const photo = FEATURED_WORK.find(project => `/work/${project.slug}` === current.to)?.photos?.[0];

  return (
    <section className="hero-work" aria-labelledby="hero-work-title">
      <h2 id="hero-work-title" className="label">Across the stack</h2>
      <div className="hero-work-controls" role="group" aria-label="Work examples">
        {examples.map((example, index) => (
          <button key={example.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {example.label}
          </button>
        ))}
      </div>
      <div className="hero-work-visual" key={current.label}>
        {photo ? (
          <img {...photo} decoding="async" />
        ) : (
          <ul aria-label="CloudLabs technical work">
            <li>ABAP programs</li>
            <li>SQL query optimization</li>
            <li>SAP BTP specifications</li>
          </ul>
        )}
      </div>
      <div className="hero-work-stage" aria-live="polite">
        {examples.map((example, index) => (
          <article className="hero-work-example" key={example.label} aria-hidden={selected !== index}>
            <h3>{example.project}</h3>
            <p>{example.summary}</p>
            <ul className="tags" aria-label="Technologies">
              {example.tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            <Link className="hero-work-link" to={example.to} tabIndex={selected === index ? undefined : -1}>{example.action}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
