import { useFetch } from "../hooks/useFetch";

export default function Services() {
 const {data:services, isLoading, error} = useFetch("services"); 

  return (
    <section id="services" className="bg-white dark:bg-slate-900 py-16 border-t border-slate-200 dark:border-slate-700">
      <div className="mx-auto max-w-6xl px-6">
        
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2">How I can help</p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Services & Expertise</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            // I removed the <Reveal> tag from your snippet as it requires a separate animation library, 
            // but kept the beautiful hover translation effect!
            <div 
              key={s.title} 
              className="h-full rounded-2xl bg-white dark:bg-slate-900/10 p-6 backdrop-blur transition-transform hover:-translate-y-2 border border-white/10 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                {s.title}
              </h3>
              <p className="text-sm text-white-300 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}