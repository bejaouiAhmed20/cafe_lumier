import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function AnimatedCounter({ to, suffix = "", decimals = 0, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 30, stiffness: 60 });

  useEffect(() => {
    if (isInView) motionValue.set(to);
  }, [isInView, to, motionValue]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix;
    });
  }, [spring, suffix, decimals]);

  return (
    <motion.span ref={ref} className={`font-display text-4xl md:text-5xl ${className || "text-charcoal"}`}>
      0{suffix}
    </motion.span>
  );
}
