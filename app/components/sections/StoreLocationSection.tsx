
import Link from "next/link";
import { MapPin, Clock, Navigation } from "lucide-react";

export default function StoreLocationSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1
        lg:grid-cols-2 gap-12 items-center">

        <div>
          <span className="text-blue-700 font-semibold text-sm
            uppercase tracking-widest">
            Find Us
          </span>

          <h2 className="text-3xl md:text-4xl font-bold
            text-slate-900 mt-3">
            Your Local Shopping Destination
          </h2>

          <p className="text-slate-500 leading-7 mt-5">
            Visit Lasata Department Store and experience
            convenient shopping with a wide range of everyday
            essentials, groceries and household products.
          </p>

          <div className="space-y-5 mt-8">

            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                <MapPin />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Our Location
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  Vyas Municipality, Tanahun, Nepal
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                <Clock />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Store Hours
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  Contact us for current opening hours.
                </p>
              </div>
            </div>

          </div>

          <Link
            href="https://www.google.com/maps/search/?api=1&query=Lasata+Department+Store+Vyas+Tanahun+Nepal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-9
            bg-blue-700 text-white px-7 py-3.5 rounded-lg
            font-semibold hover:bg-blue-800 transition"
          >
            <Navigation size={18} />
            Get Directions
          </Link>
        </div>

        {/* Replace with your actual store map embed */}
        <div className="rounded-2xl overflow-hidden h-[350px]
          bg-slate-100 border border-slate-200">
          <iframe
            title="Lasata Department Store Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4190.3142779393565!2d84.26323385068594!3d27.974913919874254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995a90075c4c3c5%3A0x932b5de784d48966!2sLasata%20Department%20Stores!5e0!3m2!1sen!2snp!4v1797485480828!5m2!1sen!2snp"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />
         
        </div>

      </div>
    </section>
  );
}
