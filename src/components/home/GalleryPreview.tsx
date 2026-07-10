import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import SectionHeading from "../shared/SectionHeading";
import { galleryImages } from "../../data/gallery";

const preview = galleryImages.slice(0, 6);

export default function GalleryPreview() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="section-container">
        <SectionHeading eyebrow="Galerie" title="Un aperçu en images" />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group ${i === 0 || i === 5 ? "row-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover min-h-40 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/galerie" className="btn-secondary">
            Voir la galerie complète <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
