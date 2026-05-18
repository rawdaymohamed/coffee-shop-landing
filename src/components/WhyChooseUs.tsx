const benefits = [
  {
    icon: "01",
    title: "Fresh coffee daily",
    description: "Brewed in small batches from morning to close.",
  },
  {
    icon: "02",
    title: "Order ahead",
    description: "Grab your favorites faster on busy mornings.",
  },
  {
    icon: "03",
    title: "Cozy seating",
    description: "Settle in for work, reading, or catching up.",
  },
  {
    icon: "04",
    title: "Free Wi-Fi",
    description: "Stay connected while you sip and unwind.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#f4eadc] px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
            Why choose us
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            The little things that make your visit easy.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-2xl border border-[#d8c4ae] bg-[#fffaf3] p-6 shadow-sm shadow-[#4a2c1d]/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ead6bd] text-sm font-bold text-[#4a2c1d]">
                {benefit.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold">{benefit.title}</h3>
              <p className="mt-3 leading-7 text-stone-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
