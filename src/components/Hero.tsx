const Hero = () => {
  return (
    <section className="bg-[#f4eadc] text-[#2f2118]">
      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:py-20 lg:gap-16 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b4f1d] sm:text-sm">
            Your local coffee shop
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Fresh Coffee, Cozy Mornings, Right Around the Corner
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#6f5a4b] sm:text-lg">
            Start your day with freshly brewed coffee, buttery pastries, and a
            cozy local space made for slow mornings, quick catch-ups, and a
            warm hello.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#menu"
              className="inline-flex justify-center rounded-full bg-[#4a2c1d] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#4a2c1d]/20"
            >
              Order Online
            </a>
            <a
              href="#location"
              className="inline-flex justify-center rounded-full border border-[#4a2c1d]/20 bg-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#4a2c1d]"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl">
          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-2xl shadow-[#4a2c1d]/10">
            <div
              aria-label="A warm cafe counter with coffee and pastries"
              className="aspect-[16/10] rounded-[1.5rem] bg-cover bg-center"
              role="img"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(47, 33, 24, 0.02), rgba(47, 33, 24, 0.42)), url('https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80')",
              }}
            />
            <div className="px-3 py-5 sm:px-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9b4f1d]">
                Morning special
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-2xl font-bold text-[#2f2118]">
                  Latte + fresh croissant
                </h2>
                <p className="max-w-sm text-sm leading-6 text-[#6f5a4b]">
                  Freshly brewed coffee, warm pastries, and a quiet table by
                  the window.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-white px-5 py-4 text-[#4a2c1d] shadow-xl shadow-[#4a2c1d]/10">
            <p className="text-sm font-bold">Open daily from 7 AM</p>
            <p className="mt-1 text-xs text-[#7d6555]">
              Fresh coffee, quiet tables, easy mornings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
