import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";

const items = [
  {
    icon: Eye,
    label: "Our Vision",
    title: "A Premier & Trusted Financial Partner",
    desc: "To become a premier & trusted partner for individuals, families and businesses/institutions/companies by providing innovative, personalized, and cost-effective insurance solutions safeguarding our clients future. We aim to redefine the insurance industry through technology-driven efficiency, exceptional customer service, and a commitment to transparency, security of personal financial and medical data through BlockChain Technology ensuring peace of mind and lifelong financial security for our Clients & Investors.",
  },
  {
    icon: Target,
    label: "Our Mission",
    title: "Legacy Meets Cutting-Edge Security",
    desc: "To pioneer a new standard in financial protection by merging our 25-year human legacy with cutting-edge security. We are dedicated to delivering bespoke insurance and investment strategies that evolve with our clients, ensuring that every family and organization we serve remains resilient against uncertainty and empowered toward growth.",
  },
];

const VisionMissionSection = () => (
  <section id="vision-mission" className="section-padding bg-secondary/40 pattern-grid">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Vision &amp; Mission</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Guiding Principles</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {items.map((it, idx) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="service-card p-8 md:p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center mb-6">
              <it.icon className="w-7 h-7 text-teal" />
            </div>
            <p className="text-teal font-semibold text-xs tracking-[0.2em] uppercase mb-2">{it.label}</p>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">{it.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default VisionMissionSection;
