import { motion } from "framer-motion";
import { Linkedin, Facebook, Twitter } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import anilImg from "@/assets/anil-kulkarni.jpg";
import vaishaliImg from "@/assets/vaishali-kulkarni.jpg";
import rugvedImg from "@/assets/rugved.jpg";
import bhushanImg from "@/assets/bhushan.jpg";
import shreekantImg from "@/assets/shreekant.jpg";
import balasahebImg from "@/assets/balasaheb-chavan.jpg";
import saurabhImg from "@/assets/saurabh.jpg";

type TeamMember = {
  name: string;
  role: string;
  img: string;
  placeholder?: boolean;
  showSocials?: boolean;
};

const team: TeamMember[] = [
  {
    name: "Dr. Anil Kulkarni",
    role: "Senior Insurance Consultant & Founder",
    img: anilImg,
    showSocials: true,
  },
  {
    name: "Vaishali",
    role: "Operations Manager",
    img: vaishaliImg,
  },
  {
    name: "Rugved",
    role: "Finance Manager",
    img: rugvedImg,
  },
  {
    name: "Bhushan",
    role: "Digital & Social Media Expert",
    img: bhushanImg,
  },
  {
    name: "Shreekant",
    role: "IT Expert",
    img: shreekantImg,
  },
  {
    name: "Balasaheb Chavan",
    role: "LIC - 14 Times MDRT",
    img: balasahebImg,
  },
  {
    name: "Saurabh",
    role: "Customer Relationship Manager",
    img: saurabhImg,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const TeamCard = ({ member }: { member: TeamMember }) => {
  const isPlaceholder = member.placeholder;
  return (
    <div className="team-item group">
      <div className="team-photo-wrapper">
        {isPlaceholder ? (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <span className="font-display text-sm text-muted-foreground tracking-wider uppercase">
              To Be Announced
            </span>
          </div>
        ) : (
          <img
            src={member.img}
            alt={`${member.name} - ${member.role} at WiFS (Wealth Icon Financial Solutions)`}
            className="team-photo"
          />
        )}
        {!isPlaceholder && member.showSocials && (
          <div className="social-overlay">
            <div className="social-icons">
              {[Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="social-icon"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                  aria-label={`${member.name}'s social profile`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="team-info">
        <h3 className="team-name">{member.name || "\u00A0"}</h3>
        <p className="team-role">{member.role}</p>
      </div>
    </div>
  );
};

const TeamSection = () => (
  <section id="team" className="section-padding bg-secondary/50">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Our Team</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Meet the Experts</h2>
        <p className="text-muted-foreground">A dedicated team of professionals committed to securing your financial future.</p>
      </div>

      {/* Mobile: swipeable carousel */}
      <div className="md:hidden max-w-sm mx-auto px-4">
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {team.map((member, idx) => (
              <CarouselItem
                key={member.name || `placeholder-m-${idx}`}
                className="basis-4/5"
              >
                <TeamCard member={member} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <p className="text-center text-xs text-muted-foreground mt-4">Swipe to see more →</p>
      </div>

      {/* Tablet & Desktop: grid (unchanged) */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="hidden md:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-8 gap-6 max-w-6xl mx-auto"
      >
        {team.map((member, idx) => {
          const lgClass =
            idx < 4
              ? "lg:col-span-2"
              : idx === 4
                ? "lg:col-span-2 lg:col-start-2"
                : "lg:col-span-2";
          return (
            <motion.div
              key={member.name || `placeholder-${idx}`}
              variants={item}
              className={lgClass}
            >
              <TeamCard member={member} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
);

export default TeamSection;
