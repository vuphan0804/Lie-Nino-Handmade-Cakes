export default function SignatureCakes() {
  const cakes = [
    {
      name: "Vanilla Bloom",
      description: "Soft vanilla sponge with fresh cream and seasonal berries.",
      price: "From €58",
      image: "/cakes/vanilla-bloom.png",
    },
    {
      name: "Matcha Garden",
      description: "Premium matcha cake with delicate cream layers.",
      price: "From €56",
      image: "/cakes/matcha-garden.png",
    },
    {
      name: "Chocolate Love",
      description: "Rich Belgian chocolate with silky ganache.",
      price: "From €62",
      image: "/cakes/chocolate-love.png",
    },
  ];

  return (
    <section className="bg-[#faf8f4] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 uppercase tracking-[5px] text-[#83957a]">
            Our Cakes
          </p>

          <h2
            className="text-5xl text-[#3f3f3f]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Signature Collection
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {cakes.map((cake) => (
            <div key={cake.name} className="group">
              <div className="overflow-hidden rounded-[30px]">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-6 text-center">
                <h3
                  className="text-3xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {cake.name}
                </h3>

                <p className="mt-2 text-gray-500">{cake.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
