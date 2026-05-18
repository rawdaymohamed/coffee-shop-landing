const menuItems = [
  {
    name: "Signature Latte",
    description: "Rich espresso with steamed milk and a silky foam finish.",
    price: "$5.50",
  },
  {
    name: "Iced Caramel Coffee",
    description: "Chilled coffee with caramel, milk, and a smooth sweet finish.",
    price: "$5.75",
  },
  {
    name: "Cold Brew",
    description: "Slow-steeped coffee served over ice for a bold, mellow cup.",
    price: "$4.75",
  },
  {
    name: "Fresh Croissant",
    description: "Buttery, flaky pastry baked fresh each morning.",
    price: "$4.25",
  },
];

const FeaturedMenu = () => {
  return (
    <section id="menu" className="px-5 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
            Featured menu
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Customer favorites, ready all day.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="flex min-h-56 flex-col justify-between rounded-2xl border border-[#d8c4ae] bg-[#fffaf3] p-6 shadow-sm shadow-[#4a2c1d]/5"
            >
              <div>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-4 leading-7 text-stone-600">
                  {item.description}
                </p>
              </div>
              <p className="mt-8 text-lg font-bold text-amber-800">
                {item.price}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
