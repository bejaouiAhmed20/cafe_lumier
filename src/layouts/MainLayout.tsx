import type { ReactNode } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useScrollToTop } from "../hooks/useScrollToTop";

export default function MainLayout({ children }: { children: ReactNode }) {
  useScrollToTop();
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
