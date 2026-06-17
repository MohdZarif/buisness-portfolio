import {
  Code2,
  Palette,
  Megaphone,
  Compass,
  Smartphone,
  LifeBuoy,
} from "lucide-react";
import { services } from "../data/content";

const icons = {
  Code2,
  Palette,
  Megaphone,
  Compass,
  Smartphone,
  LifeBuoy,
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-brand-600">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Services Built for Your Business
          </h2>
          <p className="mt-4 text-gray-600">
            Whether you're launching something new or improving what you already have,
            we offer the full range of services to help your business thrive online.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <div
                key={service.title}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-brand-200 hover:shadow-lg transition-all bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
