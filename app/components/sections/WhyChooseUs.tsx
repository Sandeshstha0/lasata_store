
import {
  ShoppingBasket,
  BadgeCheck,
  Wallet,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: ShoppingBasket,
    title: "Everything Under One Roof",
    description:
      "From groceries to household essentials, find everything your family needs in one convenient place.",
  },
  {
    icon: BadgeCheck,
    title: "Quality You Can Trust",
    description:
      "We focus on providing quality products to make everyday shopping reliable and comfortable.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    description:
      "Enjoy everyday essentials at prices that bring value to your shopping experience.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "Your satisfaction matters to us. We believe in friendly service and lasting relationships.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-blue-700 font-semibold text-sm uppercase tracking-widest">
            The Lasata Experience
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Why Shop With Lasata?
          </h2>

          <p className="text-slate-500 mt-4 leading-relaxed">
            More than just shopping, we bring comfort, convenience,
            and satisfaction to your everyday life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group p-7 rounded-2xl border border-slate-100
                bg-slate-50 hover:bg-white hover:shadow-xl
                hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center
                  rounded-xl bg-blue-100 text-blue-700
                  group-hover:bg-blue-700 group-hover:text-white
                  transition-colors"
                >
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold mt-6 text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 mt-3 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
