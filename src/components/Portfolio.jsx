import { ArrowUpRight } from "lucide-react";
import { portfolioItems } from "../data/content";

export default function Portfolio() {
  return (
    <section id="work" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-brand-600">
            Our Work
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Recent Projects
          </h2>
          <p className="mt-4 text-gray-600">
            A look at some of the work we've delivered for clients across industries.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-8">
          {portfolioItems.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-lg transition-all"
            >
              <div className="h-48 bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center">
                <ArrowUpRight
                  size={32}
                  className="text-white opacity-70 group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold tracking-wide uppercase text-brand-600">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
