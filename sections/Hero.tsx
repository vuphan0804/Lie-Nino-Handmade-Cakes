import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <Image
        src="/cakes/background.png"
        alt="Lie Nino Handmade Cakes"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/45 to-transparent" />

      {/* Content */}
      <Container className="relative flex min-h-[calc(100vh-5rem)] items-center">
        <div className="max-w-2xl">
          <SectionTitle
            eyebrow="Handmade Cakes"
            title={
              <>
                Made with Love,
                <br />
                for Special Moments
              </>
            }
            description={
              <>
                Natural ingredients.
                <br />
                Fresh every day.
                <br />
                Crafted by hand, for you.
              </>
            }
          />

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button variant="primary" size="lg">
              Explore Cakes
            </Button>

            <Button variant="outline" size="lg">
              Order Now
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
