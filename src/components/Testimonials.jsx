import { Quote } from "lucide-react";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-brand-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-brand-300">
            Client Feedback
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            What Our Clients Say
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <Quote className="text-brand-400" size={28} />
              <p className="mt-4 text-gray-200 leading-relaxed">{t.quote}</p>
              <div className="mt-6">
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-sm text-brand-300">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
