const Footer = () => {
  return (
    <footer className="bg-[#2f2118] px-5 py-10 text-[#d9cbbb] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold text-white">Roast & Rest</p>
          <p className="mt-2 text-sm">
            Copyright 2026 Roast & Rest. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap gap-5 text-sm">
          <a href="#menu" className="hover:text-white">
            Menu
          </a>
          <a href="#location" className="hover:text-white">
            Location
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
