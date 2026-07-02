import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Story() {
  return (
    <section className="bg-[var(--color-background)] py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="/story/story.png"
              alt="Lie Nino Handmade Cakes"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <SectionTitle
              eyebrow="Our Story"
              title="Handmade with Love"
              description="At Lie Nino, every cake is handcrafted with care using fresh ingredients and timeless recipes. We believe every celebration deserves something truly special."
            />

            <p className="mt-8 leading-8 text-[var(--color-text)]">
              From birthdays to weddings and every joyful moment in between,
              each cake is made with patience, creativity and attention to
              detail.
            </p>

            <div className="mt-10">
              <Button variant="outline">Learn More</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
