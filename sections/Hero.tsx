import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/cakes/background.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/40 to-transparent" />

      {/* Content */}
      <div
        className="
          relative
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          items-center

          px-5
          sm:px-6
          md:px-8
          lg:px-12
          xl:px-16
        "
      >
        <div className="max-w-xl">
          {/* Subtitle */}
          <p
            className="
              mb-6
              text-xs
              uppercase
              tracking-[6px]
              text-[#7c9075]
            "
          >
            Handmade Cakes
          </p>

          {/* Heading */}
          <h1
            className="
              mb-8

              text-4xl
              leading-[1.08]

              text-[#6f8668]

              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              xl:text-8xl
            "
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Made with Love,
            <br />
            for Special Moments
          </h1>

          {/* Divider */}
          <div className="mb-8 h-[2px] w-20 bg-[#a8bba3]" />

          {/* Description */}
          <p
            className="
              mb-10

              max-w-md

              text-base
              leading-8
              text-gray-700

              sm:text-lg
              lg:text-xl
            "
          >
            Natural ingredients.
            <br />
            Fresh every day.
            <br />
            Crafted by hand, for you.
          </p>

          {/* Buttons */}
          <div
            className="
              flex
              flex-col
              gap-4

              sm:flex-row
            "
          >
            <Button variant="primary" size="lg">
              Explore Cakes
            </Button>

            <Button variant="outline" size="lg">
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
