export default function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center py-20 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* LEFT COLUMN: The Text */}
        <div className="space-y-6 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-100 bg-blue-50/50 text-blue-700 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Open to English Teaching Opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Kanwar M. <br className="hidden md:block" /> 
            <span className="text-blue-600">Afaq</span>
          </h1>

          <h2 className="text-2xl font-semibold text-slate-700">
            Foreign English Teacher & Computer Science Innovator
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            A dedicated educator bridging the gap between language learning and educational technology. Based in Taoyuan City, currently pursuing a Ph.D. in Computer Science at Chang Gung University.
          </p>

          {/* NEW: Modern Contact Information Row */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a 
              href="mailto:kmafaq786@gmail.com" 
              className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all duration-300 w-fit"
            >
              <span className="text-xl group-hover:scale-110 transition-transform duration-300">📧</span>
              <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">kmafaq786@gmail.com</span>
            </a>
            
            <a 
              href="tel:0978482016" 
              className="group flex items-center gap-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 hover:shadow-sm transition-all duration-300 w-fit"
            >
              <span className="text-xl group-hover:scale-110 transition-transform duration-300">📱</span>
              <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">0978-482-016</span>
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
              className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-semibold rounded-xl border border-slate-200 shadow-sm transition-all duration-200 hover:-translate-y-1"
            >
              View Credentials
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: The Picture */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
          
          {/* Decorative background shape behind the image */}
          <div className="absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-50 scale-110"></div>
          
          {/* The Actual Image Container */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-CQrQnC-dW7TPpla6QD5RfeeP30_uY58xi-qwBfx01ui1Eqwe-y24TRP3&s=10"
              alt="Kanwar M. Afaq" 
              className="w-full h-full object-cover rounded-3xl border-8 border-white shadow-2xl rotate-8 hover:rotate-0 transition-transform duration-500"
            />
            
            {/* Small floating badge attached to the image */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
              <p className="font-bold text-slate-800 text-sm">📍 Taoyuan City</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}