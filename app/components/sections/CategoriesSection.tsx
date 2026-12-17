
import Image from "next/image";

const categories = [
  {
    name: "Groceries",
    image: "/images/groceries.jpg",
  },
  {
    name: "Snacks & Beverages",
    image: "/images/snacks.jpg",
  },
  {
    name: "Personal Care",
    image: "/images/personal-care.jpg",
  },
  {
    name: "Household Essentials",
    image: "/images/household.jpg",
  },
  {
    name: "Dairy & Frozen",
    image: "/images/dairy.jpg",
  },
  {
    name: "Daily Essentials",
    image: "/images/essentials.jpg",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-blue-700 font-semibold uppercase text-sm tracking-widest">
            Explore Our Collection
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Everything You Need
          </h2>

          <p className="text-slate-500 mt-3">
            Explore our wide range of everyday products.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {categories.map((category) => (
            <div
              key={category.name}
              className="relative h-48 md:h-64 rounded-2xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <h3 className="absolute bottom-5 left-5 text-white text-lg md:text-xl font-bold">
                {category.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
