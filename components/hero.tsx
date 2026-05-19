"use client";

import { ArrowRight, Star } from 'lucide-react';

const showcaseItems = [
  { img: "https://www.kroger.com/product/images/xlarge/front/0081006114507", label: "Headphones", price: "$79.99", offset: false },
  { img: "https://www.kroger.com/product/images/xlarge/front/0081006114507", label: "Watches", price: "$149.99", offset: true },
  { img: "https://www.kroger.com/product/images/xlarge/front/0081006114507", label: "Speakers", price: "$59.99", offset: false },
  { img: "https://www.kroger.com/product/images/xlarge/front/0081006114507", label: "Sports", price: "$39.99", offset: false },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-indigo-600">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 text-amber-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Summer Sale &mdash; Up to 40% Off
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Discover Products{" "}
              <span className="text-amber-400">You&apos;ll Love</span>
            </h1>

            <p className="text-lg text-indigo-200 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Shop thousands of curated products across electronics, fashion, home, sports, and beauty. Fast shipping and hassle-free returns on every order.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#deals"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full border border-white/20 transition-all hover:-translate-y-0.5"
              >
                View Deals
              </a>
            </div>

            <div className="flex items-center gap-8 mt-10 justify-center lg:justify-start">
              <div>
                <p className="text-2xl font-bold text-white">10K+</p>
                <p className="text-sm text-indigo-300">Products</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <p className="text-2xl font-bold text-white">50K+</p>
                <p className="text-sm text-indigo-300">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <p className="text-2xl font-bold text-white">4.9 &#9733;</p>
                <p className="text-sm text-indigo-300">Avg. Rating</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            {showcaseItems.map((item) => (
              <div
                key={item.label}
                className={[
                  "bg-white/10 backdrop-blur rounded-2xl overflow-hidden border border-white/20",
                  "hover:border-amber-400/50 transition-all hover:-translate-y-1 hover:shadow-xl",
                  item.offset ? "mt-6" : "",
                ].join(" ")}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="p-3">
                  <p className="text-white text-sm font-semibold">{item.label}</p>
                  <p className="text-amber-400 text-sm font-bold">From {item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
