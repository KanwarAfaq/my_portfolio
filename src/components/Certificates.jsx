export default function Certificates() {
  const certs = [
    {
      title: "120-Hour TESOL/TEFL Certificate",
      issuer: "Accredited Course Graduate",
      category: "Teaching Certification"
    },
    {
      title: "CEFR B2 Upper Intermediate",
      issuer: "British Council EnglishScore",
      category: "Language Assessment"
    },
    {
      title: "Write Professional Emails in English",
      issuer: "Coursera (Georgia Tech)",
      category: "Professional Development"
    },
    {
      title: "IELTS Writing Section Skills Mastery",
      issuer: "Coursera (UC Irvine)",
      category: "Language Assessment"
    },
    {
      title: "Teaching Assistant Certificate",
      issuer: "Language Teaching and Research",
      category: "Experience Certificate"
    },
    {
      title: "Experience Certificate",
      issuer: "Giraffe English School",
      category: "Experience Certificate"
    }
  ];

  return (
    <section id="certificates" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 ">
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  mb-4">Certifications & Awards</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300   max-w-2xl mx-auto">
            Continuous learning and official accreditations that support my teaching methodologies and language proficiency.
          </p>
        </div>

        {/* Grid for Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            // 1. The Outer Wrapper (overflow-hidden cuts off the giant spinning square so it stays in the box)
            // p-[2px] is the size of our animated border
            <div 
              key={index} 
              className="group relative rounded-2xl overflow-hidden p-[2px] hover:shadow-xl transition-shadow"
            >
              {/* 2. The default static border (a normal gray color when NOT hovering) */}
              <div className="absolute inset-0 bg-slate-200 transition-colors duration-300"></div>

              {/* 3. The magic spinning gradient! (Hidden by opacity-0 until you hover over the group) */}
              <div
                className="absolute inset-[-100%] opacity-0 group-hover:opacity-100 group-hover:animate-spin transition-opacity duration-500"
                style={{
                  // A beautiful multi-color wheel using modern CSS
                  backgroundImage: "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #ef4444, #eab308, #22c55e, #3b82f6)",
                  // Slows down the spin to 3 seconds so it looks elegant, not dizzying
                  animationDuration: "3s" 
                }}
              ></div>

              {/* 4. The actual white card sitting on top! (z-10 ensures it stays on top of the spinning background) */}
              <div className="relative h-full bg-slate-50 dark:bg-slate-800/50 p-6 rounded-[14px] z-10 flex flex-col">
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-white dark:bg-slate-900 text-blue-600 border border-slate-200 dark:border-slate-700  text-xs font-bold rounded-full mb-4 shadow-sm">
                    {cert.category}
                  </span>
                  
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white  mb-2 leading-tight">
                    {cert.title}
                  </h3>
                  
                  <p className="text-sm font-medium text-slate-500 mt-auto">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}