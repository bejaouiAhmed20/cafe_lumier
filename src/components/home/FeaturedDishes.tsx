import { Link } from "react-router-dom";
import SectionHeading from "../shared/SectionHeading";
import MenuItemCard from "../menu/MenuItemCard";
import { menuItems } from "../../data/menuItems";
import { HiArrowRight } from "react-icons/hi";

const featuredIds = ["di-1", "ca-1", "de-1", "dj-1"];

export default function FeaturedDishes() {
  const featured = featuredIds.map((id) => menuItems.find((m) => m.id === id)!).filter(Boolean);

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="section-container">
        <SectionHeading
          eyebrow="À la carte"
          title="Nos plats signature & recommandations du chef"
          description="Une sélection de nos créations les plus appréciées, entre plats généreux, cafés d'exception et pâtisseries maison."
        />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/menu" className="btn-secondary">
            Voir tout le menu <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
