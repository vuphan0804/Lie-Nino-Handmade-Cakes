export default function Features() {
  const features = [
    {
      title: "Natural Ingredients",
      description: "Carefully selected ingredients for every cake.",
    },
    {
      title: "Handmade Daily",
      description: "Freshly crafted with attention to every detail.",
    },
    {
      title: "Made with Love",
      description: "Created for birthdays and special celebrations.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-[#83957a]">
            Why Lie Nino
          </p>

          <h2 className="text-4xl">Good Ingredients Make Good Cakes</h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-[#faf8f4] p-10 text-center"
            >
              <h3 className="mb-4 text-2xl">{item.title}</h3>

              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
