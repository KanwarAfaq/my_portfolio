export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Copyright & Name */}
        <div className="text-center md:text-left">
          <p className="text-lg font-bold text-white tracking-wide">Kanwar M. Afaq</p>
          <p className="text-sm mt-1">© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>

        {/* Right Side: Quick Links */}
        <div className="flex gap-6">
          <a href="mailto:kmafaq786@gmail.com" className="hover:text-white transition-colors duration-200">
            Email Me
          </a>
          <a href="#experience" className="hover:text-white transition-colors duration-200">
            Experience
          </a>
          <a href="#certificates" className="hover:text-white transition-colors duration-200">
            Certificates
          </a>
        </div>

      </div>
    </footer>
  );
}