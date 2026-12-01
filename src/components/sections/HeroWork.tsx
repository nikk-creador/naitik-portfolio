import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { PLATTER_CHECKOUT_PHOTO } from "../../data/Home";

export default function HeroWork() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="hero-work"
      aria-labelledby="hero-work-title"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .4, ease: "easeOut" }}
    >
      <p className="label">One engineering decision</p>
      <h2 id="hero-work-title">How do you split a bill when guests order individually and share a dish?</h2>
      <div className="hero-work-visual">
        <img {...PLATTER_CHECKOUT_PHOTO} decoding="async" />
      </div>
      <Link className="hero-work-link" to="/work/platter">See how I designed the split-bill logic</Link>
    </motion.section>
  );
}
