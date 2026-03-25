import { motion } from "framer-motion";
import { Mail, Phone, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const smooth = { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const };

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ ...smooth, delay: 0.1 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Get in Touch
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-foreground mb-4">
            Let's <span className="italic text-gold-gradient">Create</span>
          </h2>
          <div className="line-gold mx-auto mb-10" />

          <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto mb-12 leading-relaxed">
            Ready to tell your story through stunning visuals? I'd love to hear
            about your project and bring your vision to life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-16"
        >
          <a
            href="tel:+1234567890"
            className="group flex items-center gap-3 font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-500"
          >
            <Phone className="w-4 h-4 text-primary" />
            +1 (234) 567-890
          </a>
          <a
            href="mailto:hello@alexandervoss.com"
            className="group flex items-center gap-3 font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-500"
          >
            <Mail className="w-4 h-4 text-primary" />
            hello@alexandervoss.com
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.5 }}
          className="flex justify-center gap-6 mb-16"
        >
          {socials.map((s, i) => (
            <motion.a
              key={i}
              href={s.href}
              whileHover={{ y: -2, transition: { duration: 0.4, ease: "easeOut" } }}
              whileTap={{ scale: 0.97 }}
              className="p-3 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-500"
              aria-label={s.label}
            >
              <s.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <div className="pt-8 border-t border-border">
          <p className="font-body text-xs text-muted-foreground tracking-wider">
            © 2025 Alexander Voss Photography. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
