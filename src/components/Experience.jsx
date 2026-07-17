import { useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
export default function Experience() {
 const { data: jobs, isLoading, error } = useFetch("experience");

  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12">Professional Experience</h2>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="space-y-8">
            {jobs.map((job, index) => (
              <div key={index} className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                  
                  <div className="hidden md:block col-span-1 pt-1">
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400 block">{job.job_title}</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">{job.duration}</span>
                  </div>

                  <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                   

              
                    <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">{job.company}</p>
                    
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {job.description}
                    </p>

                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}