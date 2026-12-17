
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const updates = [
  {
    category: "Offers",
    title: "Frozen Items Available",
    description:
      "Explore our available frozen food products and enjoy convenient shopping.",
  image: "/news/frozenanditems.jpg",
    link:  "https://sajilosnacks.kyte.site/en/c/frozen-items/1762771994100-PPnNR",
    button: "Explore Products",
  },
  {
    category: "Catalog",
    title: "Sajilo Snacks",
    description:
      "Discover our catalog and find your favourite snacks.",
    image: "/2.jpg",
    link: "https://sajilosnacks.kyte.site/en",
    button: "View Catalog",
  },
  {
    category: "Our Store",
    title: "Visit Lasata",
    description:
      "Experience convenient shopping at Lasata Department Store.",
    image: "/images/store.jpg",
    link: "https://maps.app.goo.gl/pKAfSz9xND1DzvKr9",
    button: "Visit Us",
  },
  {
    category: "Latest News",
    title: "What's New at Lasata",
    description:
      "Stay updated with our latest announcements and store updates.",
    image: "/images/news.jpg",
    link: "https://www.facebook.com/LasataDS",
    button: "Read More",
  },
];

export default function KnowMoreSection() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              Discover More
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
              Know More About Lasata
            </h2>

            <p className="text-slate-500 mt-3">
              Explore our products, updates and shopping experience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {updates.map((item) => (
            <article
              key={item.title}
              className="group bg-white rounded-2xl overflow-hidden
              border border-slate-100 shadow-sm
              hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold text-blue-700 uppercase">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold text-slate-900 mt-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 mt-3 leading-6">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  className="inline-flex items-center gap-2 mt-5
                  text-blue-700 text-sm font-semibold
                  hover:gap-3 transition-all"
                >
                  {item.button}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
