import { motion } from "framer-motion";
import wifsBanner from "@/assets/wifs-banner.png";

const BannerSection = () => (
  <section className="py-8 md:py-12 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-[var(--card-radius)] overflow-hidden shadow-2xl shadow-primary/20"
      >
        <img
          src={wifsBanner}
          alt="WiFS Insurance & Investments - Secure Your Future with Smart Insurance & Investment. Trusted Financial Guidance and Wealth Planning Experts."
          className="w-full h-auto block"
          loading="lazy"
        />
      </motion.div>
    </div>
  </section>
);

export default BannerSection;
