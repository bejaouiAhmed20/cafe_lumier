import { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { restaurantInfo } from "../../data/restaurant";
import { menuCategories } from "../../data/menuCategories";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-cream-dark border-t border-black/5">
      <div className="section-container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-10 h-10 rounded-full bg-sage-dark text-white flex items-center justify-center font-display text-lg">
              CL
            </span>
            <span className="font-display text-xl text-charcoal">{restaurantInfo.name}</span>
          </div>
          <p className="text-charcoal-light text-sm leading-relaxed max-w-xs">{restaurantInfo.subtitle}</p>
          <div className="flex gap-3 mt-6">
            {[
              { icon: FaInstagram, href: restaurantInfo.social.instagram },
              { icon: FaFacebookF, href: restaurantInfo.social.facebook },
              { icon: FaTiktok, href: restaurantInfo.social.tiktok },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-charcoal hover:bg-sage-dark hover:text-white transition-colors shadow-softer"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-charcoal">Navigation</h4>
          <ul className="space-y-2 text-sm text-charcoal-light">
            {[
              ["Accueil", "/"],
              ["À propos", "/a-propos"],
              ["Réservation", "/reservation"],
              ["Événements", "/evenements"],
              ["Avis Clients", "/avis-clients"],
              ["Contact", "/contact"],
              ["FAQ", "/faq"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-terracotta transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-charcoal">Le Menu</h4>
          <ul className="space-y-2 text-sm text-charcoal-light">
            {menuCategories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to={`/menu/${c.id}`} className="hover:text-terracotta transition-colors">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-charcoal">Horaires & Newsletter</h4>
          <ul className="space-y-1 text-sm text-charcoal-light mb-5">
            {restaurantInfo.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.day}</span>
                <span className="text-charcoal">{h.time}</span>
              </li>
            ))}
          </ul>
          {subscribed ? (
            <p className="text-sm text-sage-dark font-medium">Merci pour votre inscription !</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre e-mail"
                className="flex-1 min-w-0 rounded-full px-4 py-2 text-sm border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-sage"
              />
              <button type="submit" className="btn-primary !px-4 !py-2 text-sm shrink-0">
                OK
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-black/5">
        <div className="section-container py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-charcoal-light">
          <p>© {new Date().getFullYear()} {restaurantInfo.name}. Tous droits réservés.</p>
          <div className="flex gap-5">
            <Link to="/mentions-legales" className="hover:text-terracotta">
              Mentions légales
            </Link>
            <Link to="/politique-de-confidentialite" className="hover:text-terracotta">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
