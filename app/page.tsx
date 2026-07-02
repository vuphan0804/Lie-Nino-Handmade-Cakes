import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/sections/Hero";
import SignatureCakes from "@/sections/SignatureCakes";
import Gallery from "@/sections/Gallery";
import Story from "@/sections/Story";
import CTA from "@/sections/CTA";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header />

      <main className="pt-20">
        <Hero />
        <SignatureCakes />
        <Gallery />
        {/* <Story /> */}
        <CTA />
        <Footer />
      </main>
    </>
  );
}
