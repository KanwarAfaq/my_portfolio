import { useFetch } from "../hooks/useFetch";

export default function Certificates() {
  const { data: certs, isLoading, error } = useFetch("certifications");

  return (
    // 1. Added bg-slate-50 for light mode, dark:bg-[#0f172a] for dark mode
    <section id="certificates" className="py-24 bg-slate-50 dark:bg-[#0f172a] border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          {/* 2. Added text-slate-900 for light mode */}
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">
            Credentials & Certifications
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg transition-colors">
            Verified achievements and professional development.
          </p>
        </div>

        {error && (
          <div className="text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-900/50 mb-8">
            Failed to load certificates. Is your Python backend running?
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {certs && certs.map((cert) => {
              const baseColor = cert.color || "#64748b"; 
              const bgOp10 = `${baseColor}1A`; 
              const borderOp30 = `${baseColor}4D`; 
const simpleSkillsList = cert.skills ? cert.skills.split(',').map(s => s.trim()) : [];
              return (
                
                <div 
                  key={cert.id} 
                  
                  // 3. Card background is now white in light mode, and dark navy in dark mode
                  className="flex flex-col bg-white dark:bg-[#161f33] rounded-xl border border-slate-200 dark:border-slate-800 p-6 border-t-4 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-xl"
                  style={{ borderTopColor: baseColor }}
                >
                  
                  {/* Top Row: Icon & Category */}
                  <div className="flex justify-between items-start mb-6">
                    <div 
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: bgOp10, color: baseColor }}
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: bgOp10, color: baseColor }}
                    >
                      {cert.category}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  {/* 4. Title is dark slate in light mode */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight transition-colors">
                    {cert.title}
                  </h3>
                  <p 
                    className="font-medium mb-6 text-sm"
                    style={{ color: baseColor }}
                  >
                    {cert.issuer}
                  </p>

                  {/* Metadata (Date & ID) */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
                      <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      Issued: <span className="text-slate-700 dark:text-slate-300 ml-1 font-medium">{cert.issue_date}</span>
                    </div>
                    <div className="flex items-center text-slate-500 text-sm font-mono tracking-wide">
                      <span className="mr-2">#</span>
                      {cert.credential_id}
                    </div>
                  </div>

                  {/* Skills / Tags */}
                  
              {/* ---> NOW WE MAP OVER THE NEW LIST <--- */}
                  {simpleSkillsList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {simpleSkillsList.map((skill, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1.5 rounded-full border text-xs font-medium font-mono"
                          style={{ 
                            borderColor: borderOp30, 
                            backgroundColor: bgOp10, 
                            color: baseColor 
                          }}
                        >
                          {/* If you want the {} brackets to show up, leave them here. If not, just use {skill} */}
                          {`${skill}`}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="mt-auto space-y-3">
                    {cert.verify_url && (
                      <a 
                        href={cert.verify_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border font-semibold transition-opacity duration-200 hover:opacity-80"
                        style={{ borderColor: baseColor, color: baseColor }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Verify Certificate
                        <svg className="w-3 h-3 ml-1 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    )}

                    {cert.pdf_url && (
                      <a 
                        href={cert.pdf_url}
                        target="_blank" 
                        rel="noopener noreferrer"
                        // 5. Button adapts to light/dark mode for the PDF view
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-100 dark:bg-white hover:bg-slate-200 dark:hover:bg-slate-100 text-slate-900 font-bold transition-colors duration-200 shadow-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        View PDF
                        <svg className="w-3 h-3 ml-1 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}