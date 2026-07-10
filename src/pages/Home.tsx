import Seo from "../components/shared/Seo";
import Hero from "../components/home/Hero";
import Philosophy from "../components/home/Philosophy";
import FeaturedDishes from "../components/home/FeaturedDishes";
import TodaySpecials from "../components/home/TodaySpecials";
import TestimonialsPreview from "../components/home/TestimonialsPreview";
import GalleryPreview from "../components/home/GalleryPreview";
import ReservationCta from "../components/home/ReservationCta";

export default function Home() {
  return (
    <>
      <Seo
        title="Accueil"
        description="Café Lumière, café-restaurant parisien au cadre lumineux : cuisine française raffinée, cafés d'exception et pâtisseries maison."
      />
      <Hero />
      <Philosophy />
      <FeaturedDishes />
      <TodaySpecials />
      <TestimonialsPreview />
      <GalleryPreview />
      <ReservationCta />
    </>
  );
}
