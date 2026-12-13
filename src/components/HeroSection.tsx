import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { scrollY } = useScroll();
  // Subtle parallax: image translates slower than scroll
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const scale = useTransform(scrollY, [0, 600], [1.05, 1.15]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <motion.img
        src={heroBg}
        alt="Modern city skyline representing financial growth"
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-[hsl(212,88%,24%,0.75)]" />
      <div className="relative z-10 text-center px-5 sm:px-6 max-w-4xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-teal font-body text-[10px] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6 px-2"
        >
          WiFS — Wealth Icon Financial Solutions
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-hero text-[hsl(0,0%,100%)] leading-[1.1] mb-5 sm:mb-6 tracking-tight"
        >
          <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
            Insurance &amp; Investment
          </span>
          <span className="text-teal block whitespace-nowrap text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-2 sm:mt-3">
            Creating Wealth – Securing Futures
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-[hsl(210,20%,85%)] text-sm sm:text-base md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 font-body px-2"
        >
          Trusted insurance advisory and wealth management services for over 25 years. Protecting families, securing futures, Creating Wealth.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto"
        >
          <a
            href="#contact"
            className="btn-shine inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg bg-teal text-teal-foreground font-semibold text-sm sm:text-base hover:shadow-[0_8px_30px_hsl(189,100%,37%,0.4)]"
          >
            Book Free Consultation
          </a>
          <a
            href="#about"
            className="btn-shine inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg border border-[hsl(0,0%,100%,0.3)] text-[hsl(0,0%,100%)] font-semibold text-sm sm:text-base hover:bg-[hsl(0,0%,100%,0.1)]"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
