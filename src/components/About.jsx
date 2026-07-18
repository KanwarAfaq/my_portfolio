import{ useFetch } from "../hooks/useFetch";
export default function About() {
 const{ data: education, isLoading, error } = useFetch("education");

  return (
    
    // 1. Change section background (bg-slate-50 dark:bg-slate-800/50 becomes dark:bg-slate-800/50)
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-800/50 dark:bg-slate-800/50 transition-colors duration-300">
    
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        <div>
            
          {/* 2. Change Text Colors */}
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  dark:text-white mb-6">About My Journey</h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300   dark:text-slate-300 leading-relaxed text-lg">
            {education.map((edu, index) => (
          <div 
  key={index} 
  className="relative p-[1.5px] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-700 shadow-sm hover:shadow-md transition-shadow group"
>
  {/* 1. Multicolor Animated Gradient Border Layer */}
  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
    <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_50%,#4d46e5_70%,#a855f7_85%,#ec4899_100%)] animate-[spin_4s_linear_infinite]" />
  </div>

  {/* 2. Card Content Mask */}
  <div className="relative bg-white dark:bg-slate-900 p-8 rounded-[15px] h-full w-full">
    <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300 font-normal tracking-wide first-letter:text-2xl first-letter:font-semibold first-letter:text-indigo-600 dark:first-letter:text-indigo-400">
      {edu.about}
    </p>
  </div>
</div>

        ))}
        </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  dark:text-white mb-8">Academic Background</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              // 3. Change Card Backgrounds and Borders
              <div key={index} className="bg-white dark:bg-slate-900 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-700  dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2 block">{edu.duration}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white  dark:text-white mb-1">{edu.school_name}</h3>
                <p className="text-slate-600 dark:text-slate-300   dark:text-slate-400 mb-4">{edu.degree}</p>
                <span className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300   dark:text-slate-300 text-xs font-medium rounded-full">
                  {edu.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}