import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GalleryLightbox from "./gallery/GalleryLightbox";

import wedding1 from "@/assets/gallery/wedding-1.jpg";
import wedding2 from "@/assets/gallery/wedding-2.jpg";
import wedding3 from "@/assets/gallery/wedding-3.jpg";
import event1 from "@/assets/gallery/event-1.jpg";
import event2 from "@/assets/gallery/event-2.jpg";
import portrait1 from "@/assets/gallery/portrait-1.jpg";
import portrait2 from "@/assets/gallery/portrait-2.jpg";
import travel1 from "@/assets/gallery/travel-1.jpg";
import travel2 from "@/assets/gallery/travel-2.jpg";
import commercial1 from "@/assets/gallery/commercial-1.jpg";
import commercial2 from "@/assets/gallery/commercial-2.jpg";

type Category = "all" | "wedding" | "events" | "portrait" | "travel" | "commercial";

interface GalleryImage {
  src: string;
  category: Category;
  title: string;
}

const images: GalleryImage[] = [
  { src: wedding1, category: "wedding", title: "Golden Hour Ceremony" },
  { src: event1, category: "events", title: "Grand Gala Night" },
  { src: portrait1, category: "portrait", title: "Dramatic Light" },
  { src: travel1, category: "travel", title: "Mountain Sunrise" },
  { src: commercial1, category: "commercial", title: "Luxury Fragrance" },
  { src: wedding2, category: "wedding", title: "Bridal Elegance" },
  { src: event2, category: "events", title: "Concert Energy" },
  { src: portrait2, category: "portrait", title: "Studio Portrait" },
  { src: travel2, category: "travel", title: "Temple at Dusk" },
  { src: commercial2, category: "commercial", title: "Timepiece" },
  { src: wedding3, category: "wedding", title: "First Dance" },
];

const categories: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "wedding", label: "Wedding" },
  { key: "events", label: "Events" },
  { key: "portrait", label: "Portrait" },
  { key: "travel", label: "Travel" },
  { key: "commercial", label: "Commercial" },
];

const ease = [0.25, 0.1, 0.25, 1] as const;

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === "all" ? images : images.filter((img) => img.category === activeFilter);

  const galleryRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = (cat: Category) => {
    setActiveFilter(cat);
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="gallery" className="section-padding bg-background">
      <div ref={galleryRef} className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">Portfolio</p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-foreground mb-4">
            Selected <span className="italic text-gold-gradient">Works</span>
          </h2>
          <div className="line-gold mx-auto" />
        </motion.div>

        {/* Sticky Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="sticky top-0 z-40 flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 py-4 bg-background/90 backdrop-blur-sm"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => handleFilterChange(cat.key)}
              className={`px-5 py-2 font-body text-xs tracking-[0.15em] uppercase transition-all duration-500 ease-out border ${
                activeFilter === cat.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-2"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                className="gallery-item relative overflow-hidden rounded-lg mb-2 cursor-pointer group"
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="eager"
                  className="block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 rounded-lg flex flex-col items-center justify-end pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                  <span className="font-body text-[9px] tracking-[0.3em] uppercase text-primary mb-1">
                    {img.category}
                  </span>
                  <span className="font-display text-lg sm:text-xl text-foreground">
                    {img.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
};

export default GallerySection;
