import Image from "next/image";
import { Plus } from "lucide-react";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

import { cakes } from "@/data/cakes";

export default function SignatureCakes() {
  return (
    <section className="bg-[var(--color-background)] py-20 lg:py-24">
      <Container>
        <SectionTitle
          eyebrow="Signature Collection"
          title="Our Handmade Cakes"
          description="Freshly handcrafted with premium ingredients."
        />

        <div
          className="
            mt-12

            grid
            grid-cols-2
            gap-5

            md:grid-cols-3

            lg:grid-cols-4
          "
        >
          {cakes.map((cake) => (
            <Card
              key={cake.id}
              className="
                group

                overflow-hidden
                rounded-3xl

                bg-white

                transition-all
                duration-300

                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={cake.image}
                  alt={cake.name}
                  fill
                  sizes="(max-width:768px) 50vw,
                         (max-width:1024px) 33vw,
                         25vw"
                  className="
                    object-cover

                    transition-transform
                    duration-500
                    ease-out

                    group-hover:scale-[1.03]
                  "
                />
              </div>

              {/* Content */}
              <div className="flex items-end justify-between p-4">
                <div className="min-w-0">
                  <h3
                    className="
                      truncate

                      text-lg
                      leading-snug

                      lg:text-xl

                      text-[var(--color-heading)]
                    "
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {cake.name}
                  </h3>

                  <p
                    className="
                      mt-1

                      text-sm

                      text-[var(--color-text)]
                    "
                  >
                    from € {cake.price.toFixed(2)}
                  </p>
                </div>

                <Button
                  variant="icon"
                  aria-label={`Add ${cake.name}`}
                  className="
    ml-3

    flex
    h-10
    w-10
    shrink-0
    items-center
    justify-center

    rounded-full

    bg-[var(--color-primary)]
    text-white

    shadow-sm

    transition-all
    duration-300

    hover:bg-[var(--color-primary-hover)]
    hover:scale-105
    active:scale-95
  "
                >
                  <Plus className="h-5 w-5 text-white stroke-[2.5]" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button variant="outline" size="lg">
            View All Cakes
          </Button>
        </div>
      </Container>
    </section>
  );
}
