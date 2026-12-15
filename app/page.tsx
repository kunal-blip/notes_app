import CallToAction from "@/components/call-to-action";
import Features from "@/components/features";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section-2";
import { HeroHeader } from "@/components/hero-section-2-header";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <HeroHeader />
      <HeroSection />
      <Features />
      <CallToAction />
      <Footer />
    </main>
  );
}
