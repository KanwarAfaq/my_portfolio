export default function CTA() {
  return (
    <section className="border-t border-slate-200 dark:border-slate-700  bg-slate-900 text-white relative overflow-hidden">
      
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-24 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Ready to start learning together?
        </h2>
        <p className="max-w-xl text-lg text-slate-300 leading-relaxed">
          Reach out and let's talk about your students' goals, your classroom dynamics, or how we can integrate technology into your curriculum.
        </p>
        
        <a
          href="mailto:kmafaq786@gmail.com"
          className="mt-4 inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-300"
        >
          <span>Get in touch today</span>
          <span className="text-xl">👋</span>
        </a>
      </div>
      
    </section>
  );
}