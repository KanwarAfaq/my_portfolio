export default function Hero() {
  // 1. Data moved here from App.jsx
  const stats = [
    { label: "Years Experience", value: "3+" },
    { label: "TOEIC Score", value: "850" },
    { label: "Ph.D. Candidate", value: "CSIE" },
    { label: "Certifications", value: "TESOL / TEFL" },
  ];

  return (
    <>
      {/* 2. Main Hero Area */}
      <section className="min-h-[90vh] flex flex-col justify-center py-20 bg-white dark:bg-slate-900">
        {/* We moved the max-w wrapper from App.jsx into here! */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* LEFT COLUMN: The Text */}
            <div className="space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-blue-50/50 text-blue-700 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                Open to English Teaching Opportunities
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white  leading-tight">
                Kanwar M. <br className="hidden md:block" /> 
                <span className="text-blue-600">Afaq</span>
              </h1>

              <h2 className="text-2xl font-semibold text-slate-700">
                Foreign English Teacher
              </h2>

              <p className="text-lg text-slate-600 dark:text-slate-300   leading-relaxed max-w-xl">
                A dedicated educator bridging the gap between language learning and educational technology. Based in Taoyuan City, currently pursuing a Ph.D. in Computer Science at Chang Gung University.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href="mailto:kmafaq786@gmail.com" 
                  className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700  rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all duration-300 w-fit"
                >
                  <span className="text-xl group-hover:scale-110 transition-transform duration-300">📧</span>
                  <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">kmafaq786@gmail.com</span>
                </a>
                
                <a 
                  href="tel:0978482016" 
                  className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700  rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all duration-300 w-fit"
                >
                  <span className="text-xl group-hover:scale-110 transition-transform duration-300">📱</span>
                  <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">0978-482-016</span>
                </a>
                  
              </div>
<a 
                  href="line:kanwarafaq" 
                  className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700  rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all duration-300 w-fit"
                >
                  <span className="text-xl group-hover:scale-110 transition-transform duration-300">🟢💬</span>
                  <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">kanwarafaq</span>
                </a>
              <div className="flex flex-wrap gap-4 pt-4 rot">
                <a 
                  href="#experience" 
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 hover:-translate-y-1"
                >
                  Explore My Journey
                </a>
                <a 
                  href="#certificates" 
                  className="hover:border-pink-800 px-6 py-3.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:bg-slate-800/50 text-slate-800 font-semibold rounded-xl border border-slate-200 dark:border-slate-700  shadow-sm transition-all duration-200 hover:-translate-y-1"
                >
                  View Credentials
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: The Picture */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-50 scale-110"></div>
              
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
                <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-CQrQnC-dW7TPpla6QD5RfeeP30_uY58xi-qwBfx01ui1Eqwe-y24TRP3&s=10"
              alt="Kanwar M. Afaq" 
              className="w-full h-full object-cover rounded-3xl border-8 border-white shadow-2xl rotate-4 hover:rotate-0 transition-transform duration-500"
            />
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
                  <p className="font-bold text-slate-800 text-sm">📍 Taoyuan City</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. The Stats Strip moved to the bottom of the Hero */}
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