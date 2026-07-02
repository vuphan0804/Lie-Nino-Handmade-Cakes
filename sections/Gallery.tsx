import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

import { gallery } from "@/data/gallery";

export default function Gallery() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <Container>
        <div className="text-center">
          <SectionTitle
            eyebrow="Sweet Moments"
            title="Gallery"
            description="A glimpse into our handmade creations."
            align="center"
          />

          <div className="mt-8">
            <Button variant="outline">View Instagram</Button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:mt-16 lg:grid-cols-5">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-3xl"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.02]
                  "
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
