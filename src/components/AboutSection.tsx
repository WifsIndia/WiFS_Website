import { motion } from "framer-motion";
import { Shield, Users, Award, TrendingUp } from "lucide-react";
import anilImg from "@/assets/anil-kulkarni.jpg";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { icon: Shield, value: "25+", label: "Years Experience" },
  { icon: Users, value: "10,000+", label: "Families Protected" },
  { icon: Award, value: "Thousands", label: "of Claims Settled" },
  { icon: TrendingUp, value: "98%", label: "Client Retention" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-[var(--card-radius)] overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
            <img src={anilImg} alt="Dr. Anil Kulkarni - Senior Insurance Advisor and Founder of WiFS" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 lg:right-auto lg:-bottom-8 lg:left-8 bg-teal text-teal-foreground rounded-[var(--card-radius)] p-6 shadow-lg">
            <p className="font-display text-3xl font-bold">25+</p>
            <p className="text-sm opacity-90">Years of Trust</p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Building Financial Security Since 1999
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Founded by <strong className="text-foreground">Dr. Anil Kulkarni</strong> and supported by various stalwarts in various industries like Insurance, Investment, Banking, Finance, IT, <strong className="text-foreground">WiFS (Wealth Icon Financial Solutions)</strong> has been most trusted Insurance and Investment advisory. We specialize in crafting personalized portfolios that protect families, Enrich Organizations and build lasting wealth.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We Have Partnerships across Insurance, Investment & Finance Companies which brings deep expertise and a client-first philosophy.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {stats.map(s => (
              <div key={s.label} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-teal/10">
                  <s.icon className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <AnimatedCounter
                    value={s.value}
                    className="font-display text-2xl font-bold text-foreground"
                  />
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
