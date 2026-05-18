const About = () => {
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="rounded-3xl bg-amber-100 p-5 text-stone-950 sm:p-8">
          <div className="rounded-2xl border border-amber-900/10 bg-white/70 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
              Our story
            </p>
            <p className="mt-16 max-w-sm text-2xl font-bold leading-tight sm:mt-20 sm:text-3xl">
              A friendly neighborhood spot for good coffee, fresh pastries, and
              unrushed mornings.
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
            About
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Made for your everyday coffee ritual.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-stone-600 sm:text-lg">
            <p>
              We are the kind of coffee shop where the morning regulars know
              the best table by the window.
            </p>
            <p>
              The coffee is fresh, the pastries are handmade, and there is
              always a cozy corner for work, study, or catching up with friends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
