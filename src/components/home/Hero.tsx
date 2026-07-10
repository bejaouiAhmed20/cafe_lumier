import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import { restaurantInfo } from "../../data/restaurant";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
          alt="Intérieur chaleureux du Café Lumière"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/10" />
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute top-32 right-16 w-24 h-24 rounded-full bg-terracotta/30 blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute bottom-40 left-16 w-32 h-32 rounded-full bg-sage-light/30 blur-2xl"
      />

      <motion.div style={{ opacity }} className="relative z-10 h-full flex items-center">
        <div className="section-container">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-white/90 mb-5"
          >
            Café · Restaurant · Paris
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white max-w-3xl leading-[1.05]"
          >
            {restaurantInfo.tagline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 text-white/85 text-base md:text-lg max-w-xl leading-relaxed"
          >
            {restaurantInfo.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link to="/menu" className="btn-primary">
              Découvrir le Menu <HiArrowRight />
            </Link>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 bg-white/95 text-charcoal px-8 py-[0.9rem] rounded-full font-semibold hover:bg-white transition-all hover:-translate-y-0.5 shadow-lift"
            >
              Réserver une table
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/80"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-[1px] h-10 bg-white/60"
        />
      </motion.div>
    </section>
  );
}
