"use client";

import { ArrowRight } from 'lucide-react';

const deals = [
  {
    title: "Electronics Blowout",
    subtitle: "Up to 35% off headphones, speakers & more",
    color: "from-indigo-600 to-indigo-800",
    accent: "bg-indigo-500",
    img: "https://m.media-amazon.com/images/I/510V3Z7er2L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    title: "Style Refresh",
    subtitle: "New arrivals in clothing & accessories",
    color: "from-slate-700 to-slate-900",
    accent: "bg-slate-600",
    img: "http://www.livingproof.com/cdn/shop/files/PDP-StyleRefreshMist-FS.png?v=1769463467",
  },
  {
    title: "Home & Living",
    subtitle: "Cozy up your space for less",
    color: "from-amber-500 to-amber-700",
    accent: "bg-amber-400",
    img: "https://media.designcafe.com/wp-content/uploads/2020/12/21184029/living-room-furniture-decor-ideas.jpg",
  },
];

export default function DealsBanner() {
  return (
    <section id="deals" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
            Hot Deals
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Limited-time offers you won&apos;t want to miss. Shop before they&apos;re gone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.title}
              className={"relative rounded-2xl overflow-hidden bg-gradient-to-br " + deal.color + " group cursor-pointer"}
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img
                  src={deal.img}
                  alt={deal.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative p-8">
                <span className={"inline-block text-xs font-bold text-white uppercase tracking-widest px-3 py-1 rounded-full mb-4 " + deal.accent}>
                  Deal
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{deal.title}</h3>
                <p className="text-white/80 text-sm mb-6">{deal.subtitle}</p>
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 text-white font-semibold text-sm hover:gap-3 transition-all"
                >
                  Shop Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
