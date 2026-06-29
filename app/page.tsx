import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/sections/Hero";
import SignatureCakes from "@/sections/SignatureCakes";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <Hero />
        <SignatureCakes />
      </main>

      <Footer />
    </>
  );
}
