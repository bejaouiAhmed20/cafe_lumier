import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle } from "react-icons/hi";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import Accordion from "../components/shared/Accordion";
import { restaurantInfo } from "../data/restaurant";
import { faqItems } from "../data/faq";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.nom && form.email && form.message) setSent(true);
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contactez Café Lumière : adresse, téléphone, e-mail, horaires d'ouverture et formulaire de contact."
      />
      <PageHero eyebrow="Contact" title="Nous sommes à votre écoute" />

      <section className="py-16 md:py-24 bg-white">
        <div className="section-container grid lg:grid-cols-2 gap-14">
          {/* Info + form */}
          <div>
            <div className="space-y-5 mb-10">
              {[
                { icon: HiLocationMarker, text: restaurantInfo.address },
                { icon: HiPhone, text: restaurantInfo.phone },
                { icon: HiMail, text: restaurantInfo.email },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-full bg-cream-dark text-sage-dark flex items-center justify-center text-lg shrink-0">
                    <Icon />
                  </span>
                  <span className="text-charcoal-light">{text}</span>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                {[FaInstagram, FaFacebookF, FaTiktok].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-cream-dark flex items-center justify-center text-charcoal hover:bg-sage-dark hover:text-white transition-colors"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-cream rounded-3xl p-8 text-center"
              >
                <HiCheckCircle className="text-5xl text-sage-dark mx-auto mb-4" />
                <h3 className="font-display text-xl text-charcoal mb-2">Message envoyé !</h3>
                <p className="text-charcoal-light text-sm">Nous vous répondrons dans les plus brefs délais.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-cream rounded-3xl p-6 md:p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    placeholder="Votre nom"
                    className="px-4 py-3 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Votre e-mail"
                    className="px-4 py-3 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-sage"
                  />
                </div>
                <input
                  value={form.sujet}
                  onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                  placeholder="Sujet"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-sage"
                />
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Votre message"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-sage"
                />
                <button type="submit" className="btn-primary w-full !py-3.5">
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          {/* Map + hours */}
          <div className="space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-soft h-72 lg:h-80">
              <iframe
                title="Localisation Café Lumière"
                src={restaurantInfo.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
            <div className="bg-cream rounded-3xl p-7">
              <h3 className="font-display text-xl text-charcoal mb-4">Horaires d'ouverture</h3>
              <ul className="space-y-2 text-sm">
                {restaurantInfo.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-charcoal-light">
                    <span>{h.day}</span>
                    <span className="text-charcoal font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream">
        <div className="section-container max-w-2xl">
          <SectionHeading eyebrow="Questions fréquentes" title="Vous avez une question ?" />
          <div className="mt-12">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>
    </>
  );
}
