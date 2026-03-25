import { motion } from "framer-motion";
import { Award, Aperture, Globe, Sparkles } from "lucide-react";

const highlights = [
  { icon: Award, title: "Award Winning", desc: "Multiple international photography awards" },
  { icon: Aperture, title: "Premium Equipment", desc: "State-of-the-art cameras and lenses" },
  { icon: Globe, title: "Worldwide", desc: "Shot across 30+ countries globally" },
  { icon: Sparkles, title: "Post-Production", desc: "Cinematic color grading & retouching" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
              About
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6">
              The Art of <br />
              <span className="italic text-gold-gradient">Seeing</span>
            </h2>
            <div className="line-gold mb-8" />
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
              With over a decade behind the lens, I've dedicated my life to
              capturing moments that transcend time. Every frame tells a story —
              from intimate wedding ceremonies to grand commercial campaigns,
              I bring a cinematic eye and meticulous attention to detail.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              My approach blends fine art sensibility with photojournalistic
              honesty, creating images that are both breathtakingly beautiful
              and authentically real. I believe the best photographs aren't
              just seen — they're felt.
            </p>
          </motion.div>

          {/* Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group p-6 border border-border hover:border-primary transition-all duration-500"
              >
                <item.icon className="w-5 h-5 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
