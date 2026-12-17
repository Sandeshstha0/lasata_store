
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

export default function SajiloSnacksSection() {
  return (
    <section className="px-6 py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12
          items-center bg-white rounded-3xl overflow-hidden
          shadow-sm border border-slate-100">

          {/* Brand information */}
          <div className="p-8 md:p-14">
            <Image
             src="/news/logo.png"
              alt="Lasata Logo"
              width={220}
              height={90}
              className="object-contain object-left"
            />

            <span className="inline-block mt-8 text-sm font-bold
              uppercase tracking-widest text-blue-700">
              Our Sub-brand
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold
              text-slate-900 mt-3">
              Sajilo Snacks
            </h2>

            <p className="text-slate-600 mt-5 leading-8">
              Sajilo Snacks is an online-exclusive sub-brand of
              Lasata, created to make snacking and grocery shopping
              easier, quicker, and more enjoyable for everyone.
            </p>

            <p className="text-slate-600 mt-3 leading-8">
              With just a few clicks, discover your favourite
              snacks and everyday essentials right from home.
            </p>

            <Link
              href="/sajilo-snacks"
              className="inline-flex items-center gap-3 mt-8
              px-7 py-3.5 rounded-lg bg-blue-700 text-white
              font-semibold hover:bg-blue-800 transition-colors"
            >
              <ShoppingBag size={19} />
              Visit Sajilo Snacks
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Brand visual */}
          <div className="relative min-h-[350px] lg:min-h-[480px]
            bg-slate-100 flex items-center justify-center p-8">
            <Image
              src="/2.jpg"
              alt="Sajilo Snacks Brand"
              width={450}
              height={300}
              className="object-contain max-h-80"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
