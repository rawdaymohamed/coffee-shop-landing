const LocationHours = () => {
  return (
    <section id="location" className="bg-white px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
            Location & hours
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Come by for your next cup.
          </h2>
          <p className="mt-6 text-base leading-8 text-stone-600 sm:text-lg">
            We are easy to find downtown, with fresh coffee ready from morning
            through early evening.
          </p>
        </div>

        <div className="rounded-2xl border border-[#d8c4ae] bg-[#f4eadc] p-5 shadow-sm shadow-[#4a2c1d]/5 sm:p-6">
          <dl className="grid gap-5 text-stone-700">
            <div className="border-b border-stone-200 pb-5">
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800 sm:text-sm">
                Address
              </dt>
              <dd className="mt-2 text-base font-bold text-stone-950 sm:text-lg">
                123 Bean Street, Downtown
              </dd>
            </div>
            <div className="grid gap-4 border-b border-stone-200 pb-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800 sm:text-sm">
                  Mon - Fri
                </dt>
                <dd className="mt-2 font-bold text-stone-950">
                  7:00 AM - 7:00 PM
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800 sm:text-sm">
                  Sat - Sun
                </dt>
                <dd className="mt-2 font-bold text-stone-950">
                  8:00 AM - 6:00 PM
                </dd>
              </div>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-amber-800 sm:text-sm">
                Phone
              </dt>
              <dd className="mt-2 text-base font-bold text-stone-950 sm:text-lg">
                (555) 123-4567
              </dd>
            </div>
          </dl>

          <a
            href="https://maps.google.com/?q=123+Bean+Street+Downtown"
            className="mt-8 inline-flex w-full justify-center rounded-full bg-[#4a2c1d] px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-[#4a2c1d]/10 sm:w-auto"
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationHours;
