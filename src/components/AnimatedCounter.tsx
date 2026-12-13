import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

/**
 * Parses strings like "25+", "10,000+", "₹500Cr+", "98%" into:
 *   prefix, number, suffix — then animates the number portion.
 */
const parse = (raw: string) => {
  const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: raw, hasComma: false };
  const [, prefix, digits, suffix] = match;
  const hasComma = digits.includes(",");
  return {
    prefix,
    number: parseInt(digits.replace(/,/g, ""), 10),
    suffix,
    hasComma,
  };
};

const format = (n: number, hasComma: boolean) =>
  hasComma ? n.toLocaleString("en-IN") : String(n);

const AnimatedCounter = ({ value, duration = 1800, className }: AnimatedCounterProps) => {
  const { prefix, number, suffix, hasComma } = parse(value);
  const hasNumber = /\d/.test(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || !hasNumber) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(number * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, number, duration, hasNumber]);

  // Non-numeric values (e.g. "Thousands") render as plain text without animation
  if (!hasNumber) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(display, hasComma)}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
