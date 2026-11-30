import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import type { ReactNode, RefObject } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  progress?: MotionValue<number>;
  range?: [number, number];
  artwork?: boolean;
};

type RevealSurfaceProps = Omit<RevealProps, "progress"> & {
  progress: MotionValue<number>;
  target?: RefObject<HTMLDivElement>;
};

function RevealSurface({ children, className, progress, target, range = [.04, .42], artwork = false }: RevealSurfaceProps) {
  const eased = useSpring(progress, { stiffness: 85, damping: 24 });
  const y = useTransform(eased, range, [artwork ? 16 : 10, 0]);
  const scale = useTransform(eased, range, [artwork ? .96 : 1, 1]);

  return (
    <motion.div ref={target} className={`scroll-reveal ${className ?? ""}`} style={{ y, scale }}>
      {children}
    </motion.div>
  );
}

function TrackedReveal(props: Omit<RevealProps, "progress">) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  return <RevealSurface {...props} progress={scrollYProgress} target={target} />;
}

export default function ScrollReveal({ progress, ...props }: RevealProps) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return <div className={props.className}>{props.children}</div>;
  if (progress) return <RevealSurface {...props} progress={progress} />;
  return <TrackedReveal {...props} />;
}
