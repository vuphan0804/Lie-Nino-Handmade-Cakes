import Image from "next/image";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";

import { cakes } from "@/data/cakes";

export default function SignatureCakes() {
  return (
    <section className="bg-[#faf8f4] py-24 lg:py-32">
      <Container>
        <SectionTitle
          eyebrow="Signature Collection"
          title="Our Cakes"
          description="Freshly handcrafted cakes made with natural ingredients for every special occasion."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {cakes.map((cake) => (
            <Card
              key={cake.id}
              className="group cursor-pointer bg-transparent shadow-none"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <Image
                  src={cake.image}
                  alt={cake.name}
                  fill
                  sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 25vw"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.02]
                  "
                />
              </div>

              {/* Content */}
              <div className="pt-5 text-center">
                <h3
                  className="text-2xl text-[var(--color-heading)]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {cake.name}
                </h3>

                <p className="mt-2 text-[17px] text-[var(--color-text)]">
                  from € {cake.price.toFixed(2)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
