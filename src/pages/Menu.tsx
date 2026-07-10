import { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HiSearch } from "react-icons/hi";
import Seo from "../components/shared/Seo";
import PageHero from "../components/shared/PageHero";
import MenuItemCard from "../components/menu/MenuItemCard";
import { menuCategories } from "../data/menuCategories";
import { menuItems } from "../data/menuItems";
import type { MenuCategoryId } from "../types";

export default function Menu() {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const activeCategory = (categoryId as MenuCategoryId | undefined) ?? "tous";

  const category = menuCategories.find((c) => c.id === categoryId);

  const filtered = useMemo(() => {
    let items = menuItems;
    if (categoryId) items = items.filter((i) => i.category === categoryId);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [categoryId, search]);

  return (
    <>
      <Seo
        title={category ? category.label : "Notre Menu"}
        description={
          category
            ? category.description
            : "Découvrez la carte complète de Café Lumière : petit-déjeuner, déjeuner, dîner, desserts, cafés, thés et cocktails sans alcool."
        }
      />
      <PageHero
        eyebrow="Notre Menu"
        title={category ? category.label : "La carte du moment"}
        description={
          category
            ? category.description
            : "Une cuisine française vivante, préparée à partir de produits frais et de saison."
        }
      />

      <section className="py-14 md:py-20 bg-cream">
        <div className="section-container">
          {/* Search */}
          <div className="relative max-w-md mx-auto mb-10">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-light" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Rechercher un plat, une boisson..."
              className="w-full pl-11 pr-4 py-3 rounded-full border border-black/10 bg-white shadow-softer focus:outline-none focus:ring-2 focus:ring-sage"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            <button
              onClick={() => navigate("/menu")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === "tous"
                  ? "bg-sage-dark text-white"
                  : "bg-white text-charcoal-light hover:bg-cream-dark"
              }`}
            >
              Tous
            </button>
            {menuCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/menu/${c.id}`)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === c.id
                    ? "bg-sage-dark text-white"
                    : "bg-white text-charcoal-light hover:bg-cream-dark"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-charcoal-light py-16"
            >
              Aucun résultat pour votre recherche. Essayez un autre mot-clé.
            </motion.p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, i) => (
                <MenuItemCard key={item.id} item={item} index={i} />
              ))}
            </div>
          )}

          {!category && (
            <div className="mt-16 text-center">
              <p className="text-charcoal-light">Prêt à réserver votre table ?</p>
              <Link to="/reservation" className="btn-primary inline-flex mt-4">
                Réserver une table
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
