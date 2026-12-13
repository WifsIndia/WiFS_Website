import { motion } from "framer-motion";
import {
  Heart,
  ShieldCheck,
  PieChart,
  LineChart,
  Briefcase,
  Car,
  TrendingUp,
  Wallet,
  Umbrella,
  AlertTriangle,
} from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Life Insurance", desc: "Comprehensive life coverage plans from LIC and other Life Insurance Companies to secure your family's future and build guaranteed long-term wealth." },
  { icon: Heart, title: "Health Insurance", desc: "Premium Health Insurance plans from all Health insurance and General Insurance Companies with wide cashless hospital networks." },
  { icon: Car, title: "General Insurance", desc: "Complete protection for your assets, vehicles, and business." },
  { icon: TrendingUp, title: "Mutual Funds - SIP", desc: "Systematic investment plans for disciplined wealth creation." },
  { icon: PieChart, title: "Portfolio Analysis", desc: "Expert analysis of your existing insurance & Investment portfolio with optimization recommendations." },
  { icon: LineChart, title: "Investment Advisory", desc: "Guided investment strategies with precision advice for Building your Financial Empire." },
  { icon: Umbrella, title: "Retirement Planning", desc: "Personalized retirement strategies that ensure financial freedom and peace of mind in your golden years." },
  { icon: AlertTriangle, title: "Risk Assessment", desc: "Detailed evaluation of personal and business risks with tailored mitigation and protection strategies." },
  { icon: Wallet, title: "Loans", desc: "Tailored loan solutions to meet your personal and business needs." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const ServicesSection = () => (
  <section id="services" className="section-padding bg-secondary/50 pattern-grid">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Our Services</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Financial Solutions</h2>
        <p className="text-muted-foreground">Tailored financial protection plans designed to meet every stage of your life journey.</p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={item}
            className="service-card p-8 group cursor-default"
          >
            <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center mb-6 group-hover:bg-teal transition-colors duration-500">
              <s.icon className="w-7 h-7 text-teal group-hover:text-teal-foreground transition-colors duration-500" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}

        {/* Income Opportunities - Featured Card (10th, centered on desktop) */}
        <motion.div
          variants={item}
          className="service-card service-card-featured p-8 group cursor-default relative overflow-hidden md:col-span-2 md:max-w-md md:mx-auto md:w-full lg:col-span-3 lg:max-w-md"
        >
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-teal/20 text-teal text-[10px] font-bold uppercase tracking-wider">
            New
          </div>
          <div className="w-14 h-14 rounded-xl bg-teal flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
            <Briefcase className="w-7 h-7 text-teal-foreground" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground mb-3">Income Opportunities</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Explore part-time or full-time career paths by Partnering with us to boost your financial growth. Click below to Know more.
          </p>
          <a
            href="#opportunities"
            className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-teal text-teal-foreground font-semibold text-sm hover:shadow-[0_8px_25px_hsl(189,100%,37%,0.4)]"
          >
            Search Opportunities
          </a>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
