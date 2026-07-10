import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiCheckCircle, HiOutlineCalendar, HiOutlineClock, HiOutlineUserGroup } from "react-icons/hi";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import type { ReservationFormData } from "../types";

const occasions = ["Dîner en amoureux", "Repas d'affaires", "Anniversaire", "Célébration en famille", "Autre"];

const initialForm: ReservationFormData = {
  nom: "",
  telephone: "",
  email: "",
  personnes: 2,
  date: "",
  heure: "",
  occasion: "",
  message: "",
};

export default function Reservation() {
  const [form, setForm] = useState<ReservationFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof ReservationFormData>(key: K, value: ReservationFormData[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof ReservationFormData, string>> = {};
    if (!form.nom.trim()) newErrors.nom = "Veuillez indiquer votre nom.";
    if (!/^[\d+\s().-]{8,}$/.test(form.telephone)) newErrors.telephone = "Numéro de téléphone invalide.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Adresse e-mail invalide.";
    if (!form.date) newErrors.date = "Veuillez choisir une date.";
    if (!form.heure) newErrors.heure = "Veuillez choisir une heure.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Seo
        title="Réservation"
        description="Réservez votre table au Café Lumière en quelques clics : choisissez la date, l'heure et le nombre de convives."
      />
      <PageHero
        eyebrow="Réservation"
        title="Réservez votre table"
        description="Complétez le formulaire ci-dessous et notre équipe confirmera votre réservation dans les plus brefs délais."
      />

      <section className="py-16 md:py-24 bg-cream">
        <div className="section-container max-w-2xl">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl shadow-soft p-10 text-center"
              >
                <HiCheckCircle className="text-6xl text-sage-dark mx-auto mb-5" />
                <h2 className="font-display text-2xl text-charcoal mb-3">Réservation envoyée !</h2>
                <p className="text-charcoal-light">
                  Merci {form.nom}, votre demande pour {form.personnes} personne(s) le {form.date} à {form.heure}{" "}
                  a bien été reçue. Un e-mail de confirmation vous sera envoyé à {form.email}.
                </p>
                <button
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                  className="btn-primary mt-8"
                >
                  Nouvelle réservation
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl shadow-soft p-6 md:p-10 space-y-5"
                noValidate
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Nom complet" error={errors.nom}>
                    <input
                      value={form.nom}
                      onChange={(e) => update("nom", e.target.value)}
                      type="text"
                      placeholder="Jean Dupont"
                      className={inputClass(!!errors.nom)}
                    />
                  </Field>
                  <Field label="Téléphone" error={errors.telephone}>
                    <input
                      value={form.telephone}
                      onChange={(e) => update("telephone", e.target.value)}
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      className={inputClass(!!errors.telephone)}
                    />
                  </Field>
                </div>

                <Field label="E-mail" error={errors.email}>
                  <input
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    type="email"
                    placeholder="jean.dupont@email.fr"
                    className={inputClass(!!errors.email)}
                  />
                </Field>

                <div className="grid md:grid-cols-3 gap-5">
                  <Field label="Personnes">
                    <div className="relative">
                      <HiOutlineUserGroup className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-light" />
                      <select
                        value={form.personnes}
                        onChange={(e) => update("personnes", Number(e.target.value))}
                        className={`${inputClass(false)} pl-10 appearance-none`}
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n > 1 ? "personnes" : "personne"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </Field>
                  <Field label="Date" error={errors.date}>
                    <div className="relative">
                      <HiOutlineCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-light" />
                      <input
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        className={`${inputClass(!!errors.date)} pl-10`}
                      />
                    </div>
                  </Field>
                  <Field label="Heure" error={errors.heure}>
                    <div className="relative">
                      <HiOutlineClock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-light" />
                      <input
                        value={form.heure}
                        onChange={(e) => update("heure", e.target.value)}
                        type="time"
                        className={`${inputClass(!!errors.heure)} pl-10`}
                      />
                    </div>
                  </Field>
                </div>

                <Field label="Occasion (optionnel)">
                  <select
                    value={form.occasion}
                    onChange={(e) => update("occasion", e.target.value)}
                    className={`${inputClass(false)} appearance-none`}
                  >
                    <option value="">Sélectionner une occasion</option>
                    {occasions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Message (optionnel)">
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={4}
                    placeholder="Allergies, demandes particulières..."
                    className={inputClass(false)}
                  />
                </Field>

                <button type="submit" className="btn-primary w-full !py-3.5">
                  Confirmer la réservation
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-charcoal mb-1.5 block">{label}</span>
      {children}
      {error && <span className="text-xs text-red-500 mt-1 block">{error}</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 rounded-xl border bg-cream/60 focus:outline-none focus:ring-2 focus:ring-sage transition-colors ${
    hasError ? "border-red-400" : "border-black/10"
  }`;
}
