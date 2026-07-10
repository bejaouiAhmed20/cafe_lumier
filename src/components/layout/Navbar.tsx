import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
import { restaurantInfo } from "../../data/restaurant";

const menuLinks = [
  { label: "Petit-déjeuner", to: "/menu/petit-dejeuner" },
  { label: "Déjeuner", to: "/menu/dejeuner" },
  { label: "Dîner", to: "/menu/diner" },
  { label: "Desserts", to: "/menu/desserts" },
  { label: "Boissons", to: "/menu/boissons-chaudes" },
];

const navLinks = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Notre Menu", to: "/menu" },
  { label: "Galerie", to: "/galerie" },
  { label: "Événements", to: "/evenements" },
  { label: "Avis Clients", to: "/avis-clients" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuDropdown, setMenuDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/90 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(43,43,40,0.1)]" : "bg-transparent"
      }`}
    >
      <div className="section-container flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.span
            initial={{ rotate: -8, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-11 h-11 rounded-full bg-sage-dark text-white flex items-center justify-center font-display text-xl group-hover:bg-terracotta transition-colors duration-300"
          >
            CL
          </motion.span>
          <span className="font-display text-xl md:text-2xl text-charcoal tracking-tight">
            {restaurantInfo.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.label === "Notre Menu" ? (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={() => setMenuDropdown(true)}
                onMouseLeave={() => setMenuDropdown(false)}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                      isActive ? "text-terracotta" : "text-charcoal hover:text-terracotta"
                    }`
                  }
                >
                  {link.label}
                  <HiChevronDown className="text-xs" />
                </NavLink>
                <AnimatePresence>
                  {menuDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-8 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-soft p-3 w-56 flex flex-col gap-1"
                    >
                      {menuLinks.map((m) => (
                        <Link
                          key={m.to}
                          to={m.to}
                          className="px-3 py-2 rounded-xl text-sm text-charcoal-light hover:bg-cream-dark hover:text-charcoal transition-colors"
                        >
                          {m.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors ${
                    isActive ? "text-terracotta" : "text-charcoal hover:text-terracotta"
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Link to="/reservation" className="btn-primary text-sm">
            Réserver une table
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden text-2xl text-charcoal p-2"
          aria-label="Menu"
        >
          {mobileOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-cream border-t border-cream-dark overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-3 text-base font-medium border-b border-cream-dark ${
                      isActive ? "text-terracotta" : "text-charcoal"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/reservation"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-5 w-full"
              >
                Réserver une table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
