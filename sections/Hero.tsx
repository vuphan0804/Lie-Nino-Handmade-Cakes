import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {" "}
      {/* Mobile Background */}
      {/* Tablet Background */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/cakes/hero-mobile.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 hidden md:block xl:hidden">
        <Image
          src="/cakes/hero-tablet.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 hidden xl:block">
        <Image
          src="/cakes/hero-desktop.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </div>
      {/* Overlay */}
      <div
        className="absolute inset-0bg-gradient-to-r
from-white/80
via-white/50
to-white/5 lg:from-white/70 lg:via-white/35"
      />
      {/* Content */}
      <Container
        className="
          relative
          flex

          items-start
          lg:items-center

          min-h-[calc(100svh-5rem)]
          lg:min-h-[calc(100vh-5rem)]

          pt-24
          pb-14

          md:pt-28
          md:pb-20

          lg:py-0
        "
      >
        <div className="max-w-xl lg:max-w-2xl">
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
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Explore Cakes
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="
    w-full
    sm:w-auto

    lg:bg-transparent

    bg-white/55
    backdrop-blur-sm

    border-[var(--color-primary)]
  "
            >
              Order Now
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
