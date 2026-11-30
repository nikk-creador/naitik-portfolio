import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "../common/ScrollReveal";

const toolkit = {
  "Web & mobile": ["React", "React Native", "TypeScript", "JavaScript (ES6+)", "Redux", "Tailwind CSS", "Ant Design"],
  "APIs & data": ["REST APIs", "GraphQL", "SQL", "OpenAI API", "Prompt engineering", "Stripe", "Moneris", "SendGrid", "Webhooks"],
  Enterprise: ["SAP BTP", "SAP CAP", "Cloud Foundry", "ABAP OO", "DDIC", "BAPI", "BDC", "ALV reports"],
  "Tools & delivery": ["Git", "GitHub", "CI/CD", "Xcode", "App Store deployment", "Google Play deployment", "Jira", "Postman", "Agile / Scrum"],
};

type Category = keyof typeof toolkit;
const categories = Object.keys(toolkit) as Category[];

const rise = {
  hidden: { y: "18%", opacity: .8 },
  visible: { y: "0%", opacity: 1, transition: { duration: .48, ease: [.2, .85, .25, 1] } },
};

export default function Toolkit() {
  const [category, setCategory] = useState<Category>("Web & mobile");
  const reducedMotion = useReducedMotion();

  return (
    <ScrollReveal className="toolkit-console" range={[.07, .44]}>
      <div className="toolkit-options" role="group" aria-label="Technology categories">
        {categories.map(option => (
          <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>
            {category === option && !reducedMotion && (
              <motion.span className="toolkit-indicator" layoutId="toolkit-selection" transition={{ type: "spring", stiffness: 330, damping: 32 }} />
            )}
            <span className="toolkit-option-label">{option}</span>
          </button>
        ))}
      </div>
      <div className="toolkit-stage" aria-live="polite">
        {/* Reserve room for the tallest layout at the current width, including wrapped skills. */}
        {categories.map(option => (
          <ul key={option} className="toolkit-grid toolkit-grid-measure" aria-hidden="true">
            {toolkit[option].map(skill => <li key={skill}><span>{skill}</span></li>)}
          </ul>
        ))}
        <AnimatePresence initial={false}>
          <motion.ul
            key={category}
            className="toolkit-grid"
            aria-label={category}
            initial={reducedMotion ? false : "hidden"}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: .03 } } }}
          >
            {toolkit[category].map(skill => (
              <li key={skill}><motion.span variants={rise}>{skill}</motion.span></li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </ScrollReveal>
  );
}
