import { motion } from "framer-motion";
import { Camera, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-photographer.jpg";

const ease = [0.25, 0.1, 0.25, 1] as const;
const smooth = { duration: 1, ease };
const smoothSlow = { duration: 1.2, ease };

const stats = [
  { icon: Camera, value: "70+", label: "Projects" },
  { icon: Award, value: "8+", label: "Years Experience" },
  { icon: Users, value: "150+", label: "Clients Served" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Ken Burns */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 8, ease: "easeOut", opacity: { duration: 1.5 } }}
      >
        <img
          src={heroImage}
          alt="Photographer portrait"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full max-w-7xl mx-auto flex flex-col items-start justify-center min-h-screen pt-20">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
          className="h-px bg-primary mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smoothSlow, delay: 0.6 }}
          className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4"
        >
          Professional Photographer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smoothSlow, delay: 0.8 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-light text-foreground leading-[0.9] mb-6"
        >
          Haytham
          <br />
          <span className="text-gold-gradient font-medium italic">zrelli</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 1.1 }}
          className="font-body text-muted-foreground text-sm sm:text-base max-w-md leading-relaxed mb-10"
        >
         Photographer passionate about capturing real moments and natural emotions. 
I focus on clean, simple, and timeless images — from portraits to events and creative projects.
My goal is to turn everyday moments into lasting memories. 
        </motion.p>

        <motion.a
          href="#gallery"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smooth, delay: 1.4 }}
          whileHover={{ y: -2, transition: { duration: 0.4, ease: "easeOut" } }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center gap-3 px-10 py-4 border border-primary font-body text-xs tracking-[0.2em] uppercase text-primary transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_4px_20px_-6px_hsl(var(--primary)/0.35)]"
        >
          <span>View Gallery</span>
          <motion.span
            className="inline-block"
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.a>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smoothSlow, delay: 1.7 }}
          className="mt-16 sm:mt-24 flex gap-10 sm:gap-16"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start gap-1">
              <stat.icon className="w-4 h-4 text-primary mb-2" />
              <span className="font-display text-3xl sm:text-4xl font-light text-foreground">
                {stat.value}
              </span>
              <span className="font-body text-[10px] sm:text-xs tracking-[0.15em] uppercase text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
