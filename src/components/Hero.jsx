import { ArrowRight } from "lucide-react";
import { company, stats } from "../data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-gradient-to-b from-brand-50 to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-6">
            Digital Studio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            {company.tagline}
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            {company.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors"
            >
              Start a Project <ArrowRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 text-gray-800 font-semibold hover:border-brand-600 hover:text-brand-600 transition-colors"
            >
              Our Services
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-brand-700">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-xl flex items-center justify-center">
            <span className="text-white text-2xl font-semibold text-center px-8">
              Your brand, brought to life online
            </span>
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-200 rounded-2xl -z-10" />
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-100 rounded-2xl -z-10" />
        </div>
      </div>
    </section>
  );
}
