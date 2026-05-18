const FinalCTA = () => {
  return (
    <section className="bg-[#efe1d1] px-5 py-16 text-[#2f2118] sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b4f1d] sm:text-sm">
          Ready when you are
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
          Your coffee break is waiting.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#6f5a4b] sm:text-lg">
          Order online or visit us today.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href="#menu"
            className="inline-flex justify-center rounded-full bg-[#4a2c1d] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#4a2c1d]/15"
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
    </section>
  );
};

export default FinalCTA;
