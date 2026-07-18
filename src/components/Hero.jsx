import { useFetch } from "../hooks/useFetch"; 

export default function Hero() {
  const { data: about, isLoading: isAboutLoading, error: aboutError } = useFetch("about");
  const { data: stats, isLoading: isStatsLoading, error: statsError } = useFetch("stats");

  return (
    <>
      <section className="min-h-[90vh] flex flex-col justify-center py-20 bg-white dark:bg-slate-900">
        
        {/* Wait for data to load before mapping to prevent crashes */}
        {about && about.map((about, index) => (
          <div key={index} className="max-w-6xl mx-auto px-6 md:px-12 w-full">
            
            {/* THE GRID CONTAINER STARTS HERE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
              {/* LEFT COLUMN: The Text */}
              <div className="space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-blue-50/50 text-blue-700 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                  {about.status_tag}
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                  {about.first_name} <br className="hidden md:block" /> 
                  <span className="text-blue-600">{about.last_name}</span>
                </h1>

                <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">
                  {about.title}
                </h2>

                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  {about.bio}
                </p>

                {/* Contact Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                  <a 
                    href={`mailto:${about.email}`} 
                    className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 transition-all duration-300 w-fit"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">📧</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{about.email}</span>
                  </a>
                  
                  <a 
                    href={`tel:${about.phone}`} 
                    className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 transition-all duration-300 w-fit"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">📱</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{about.phone}</span>
                  </a>

                  <a 
                    href={`line:${about.line_id}`} 
                    className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 transition-all duration-300 w-fit"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">🟢</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{about.line_id}</span>
                  </a>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <a 
                    href="#experience" 
                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 hover:-translate-y-1"
                  >
                    Explore My Journey
                  </a>
                  <a 
                    href="#certificates" 
                    className="px-6 py-3.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-1"
                  >
                    View Credentials
                  </a>
                </div>
              </div> 
              {/* END LEFT COLUMN */}
              
              {/* RIGHT COLUMN: The Picture (Now properly inside the Grid!) */}
              <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50 scale-110"></div>
                
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-CQrQnC-dW7TPpla6QD5RfeeP30_uY58xi-qwBfx01ui1Eqwe-y24TRP3&s=10"
                    alt="Profile" 
                    className="w-full h-full object-cover rounded-3xl border-8 border-white dark:border-slate-800 shadow-2xl rotate-4 hover:rotate-0 transition-transform duration-500"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 animate-bounce" style={{ animationDuration: '3s' }}>
                    <p className="font-bold text-slate-800 dark:text-white text-sm">📍 {about.location}</p>
                  </div>
                </div>
              </div>
              {/* END RIGHT COLUMN */}

            </div> 
            {/* THE GRID CONTAINER CLOSES HERE */}

          </div>
        ))}
      </section>
      <section className="border-y border-slate-200 dark:border-slate-700  bg-slate-50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
          {stats.map((s, index) => (
            <div key={index} className="text-center transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-extrabold text-blue-600 mb-2">{s.value}</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}