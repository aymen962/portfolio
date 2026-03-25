import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  src: string;
  category: string;
  title: string;
}

interface GalleryLightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const ease = [0.25, 0.1, 0.25, 1] as const;

const GalleryLightbox = ({ images, currentIndex, onClose, onNavigate }: GalleryLightboxProps) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (currentIndex === null) return;
      let next = currentIndex + dir;
      if (next < 0) next = images.length - 1;
      if (next >= images.length) next = 0;
      onNavigate(next);
    },
    [currentIndex, images.length, onNavigate]
  );

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, navigate, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
    setTouchStart(null);
  };

  if (currentIndex === null || !images[currentIndex]) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/97 backdrop-blur-md"
        onClick={onClose}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300 z-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Nav Left */}
        <button
          onClick={(e) => { e.stopPropagation(); navigate(-1); }}
          className="absolute left-3 sm:left-6 p-2 text-muted-foreground hover:text-primary transition-colors duration-300 z-50"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        {/* Main Image */}
        <div className="flex-1 flex items-center justify-center w-full px-14 sm:px-20">
          <AnimatePresence mode="wait">
            <motion.img
              key={images[currentIndex].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease }}
              src={images[currentIndex].src}
              alt={images[currentIndex].title}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>
        </div>

        {/* Nav Right */}
        <button
          onClick={(e) => { e.stopPropagation(); navigate(1); }}
          className="absolute right-3 sm:right-6 p-2 text-muted-foreground hover:text-primary transition-colors duration-300 z-50"
        >
          <ChevronRight className="w-7 h-7" />
        </button>

        {/* Title */}
        <div className="text-center mb-4">
          <p className="font-display text-lg text-foreground">{images[currentIndex].title}</p>
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
            {currentIndex + 1} / {images.length}
          </p>
        </div>

        {/* Thumbnail Strip */}
        <div
          className="w-full px-4 pb-5 overflow-x-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex gap-1.5 justify-center">
            {images.map((img, i) => (
              <button
                key={img.src}
                onClick={() => onNavigate(i)}
                className={`relative flex-shrink-0 w-14 h-10 sm:w-16 sm:h-11 rounded overflow-hidden transition-all duration-300 ${
                  i === currentIndex
                    ? "ring-2 ring-primary opacity-100 scale-105"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GalleryLightbox;
