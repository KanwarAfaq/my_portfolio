export default function Services() {
  const services = [
    {
      title: "English Instruction",
      description: "Comprehensive teaching focusing on communication, vocabulary, phonics, and story reading for diverse age groups."
    },
    {
      title: "Curriculum Planning",
      description: "Designing tailored lesson plans, assessing student progress, and adapting teaching methodologies to meet curriculum goals."
    },
    {
      title: "Cultural Bridge",
      description: "Fostering comfortable environments to help Taiwanese students overcome shyness and build confidence in English communication."
    },
    {
      title: "Educational Tech",
      description: "Leveraging my Computer Science background and tools like Microsoft Office to integrate modern technology into the classroom."
    }
  ];

  return (
    <section id="services" className="bg-slate-900 text-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2">How I can help</p>
          <h2 className="text-3xl font-bold text-white">Services & Expertise</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            // I removed the <Reveal> tag from your snippet as it requires a separate animation library, 
            // but kept the beautiful hover translation effect!
            <div 
              key={s.title} 
              className="h-full rounded-2xl bg-white dark:bg-slate-900/10 p-6 backdrop-blur transition-transform hover:-translate-y-2 border border-white/10 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <h3 className="text-lg font-bold text-blue-300 mb-3">
                {s.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}