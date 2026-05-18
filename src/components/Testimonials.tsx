const testimonials = [
  {
    quote: "The best latte in the neighborhood.",
    name: "Maya Reynolds",
  },
  {
    quote: "My favorite morning work spot.",
    name: "Jon Parker",
  },
  {
    quote: "Friendly staff and amazing pastries.",
    name: "Leah Santos",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#f4eadc] px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
          Testimonials
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Loved by regulars, commuters, and weekend wanderers.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="rounded-2xl border border-[#d8c4ae] bg-[#fffaf3] p-6 shadow-sm shadow-[#4a2c1d]/5"
            >
              <blockquote className="text-lg font-bold leading-8 text-stone-950 sm:text-xl">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-amber-800 sm:text-sm">
                {testimonial.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
