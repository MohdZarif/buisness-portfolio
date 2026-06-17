import { process } from "../data/content";

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-brand-600">
            How We Work
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            A Simple, Proven Process
          </h2>
          <p className="mt-4 text-gray-600">
            We keep things transparent and collaborative from kickoff to launch.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((item, idx) => (
            <div key={item.step} className="relative">
              <span className="text-5xl font-bold text-brand-100">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
              {idx < process.length - 1 && (
                <div className="hidden lg:block absolute top-6 -right-4 w-8 h-px bg-gray-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
