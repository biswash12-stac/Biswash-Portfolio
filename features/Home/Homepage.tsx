import Hero from "./Component/Hero";
import Testimonials from "./testimonials";
import Navbar from "@/features/Navigation/navbar";
import Footer from "@/features/Navigation/footer";
import type { ReactNode } from "react";

export default function HomePage({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#790B13] text-[#FFF0DC]">
      <Navbar />
      <Hero />
      {children}
      <Testimonials />
      <Footer />
    </main>
  );
}