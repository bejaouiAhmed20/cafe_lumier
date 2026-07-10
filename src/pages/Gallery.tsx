import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import { galleryImages, galleryCategories } from "../data/gallery";

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("Tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "Tous" ? galleryImages : galleryImages.filter((g) => g.category === filter)),
    [filter]
  );

  const openLightbox = (id: string) => {
    const idx = filtered.findIndex((g) => g.id === id);
    setLightboxIndex(idx);
  };

  const next = () => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  const prev = () => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  return (
    <>
      <Seo
        title="Galerie"
        description="Découvrez en images l'ambiance, les plats, desserts et boissons du Café Lumière à Paris."
      />
      <PageHero eyebrow="Galerie" title="Un moment suspendu en images" />

      <section className="py-14 md:py-20 bg-cream">
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === c ? "bg-sage-dark text-white" : "bg-white text-charcoal-light hover:bg-cream-dark"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
            {filtered.map((img, i) => (
              <motion.button
                key={img.id}
                onClick={() => openLightbox(img.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 9) * 0.05 }}
                className="relative w-full mb-4 overflow-hidden rounded-2xl group block break-inside-avoid"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <span className="text-white text-sm font-medium text-left">{img.alt}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white text-3xl hover:text-terracotta transition-colors"
              aria-label="Fermer"
            >
              <HiX />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 md:left-8 text-white text-3xl hover:text-terracotta transition-colors"
              aria-label="Image précédente"
            >
              <HiChevronLeft />
            </button>
            <motion.img
              key={filtered[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 md:right-8 text-white text-3xl hover:text-terracotta transition-colors"
              aria-label="Image suivante"
            >
              <HiChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
