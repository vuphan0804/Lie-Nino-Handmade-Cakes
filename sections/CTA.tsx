import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="bg-[var(--color-background)] py-24 lg:py-32">
      <Container>
        <div
          className="
            mx-auto
            max-w-5xl

            rounded-[32px]

            border
            border-[var(--color-border)]

            bg-white

            px-8
            py-16

            text-center

            md:px-16
            md:py-20
          "
        >
          <p className="text-sm uppercase tracking-[4px] text-[var(--color-muted)]">
            Handmade with Love
          </p>

          <h2
            className="mt-6 text-4xl leading-tight text-[var(--color-heading)] md:text-5xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to Create
            <br />
            Something Sweet Together?
          </h2>

          <p className="mx-auto mt-8 max-w-2xl leading-8 text-[var(--color-text)]">
            Whether it's a birthday, wedding, anniversary or a simple family
            gathering, we'd love to create a handmade cake that makes your
            celebration unforgettable.
          </p>

          <div className="mt-12">
            <Button size="lg">Order Your Cake</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
