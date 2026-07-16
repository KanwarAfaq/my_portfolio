import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient"; // Import our bridge

export default function Experience() {
  // 1. State to hold our data and a loading indicator
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Fetch the data when the component loads
  useEffect(() => {
    async function fetchExperience() {
      try {
        // Query the 'experience' table
        const { data, error } = await supabase
          .from("work_experience")
          .select("*")
          .order("id", { ascending: false }); // Orders so newest is top

        if (error) {
          console.error("Error fetching experience:", error.message);
          return;
        }

        if (data) {
          setJobs(data);
        }
      } catch (error) {
        console.error("Unexpected error:", error);
      } finally {
        setIsLoading(false); // Turn off the loading state
      }
    }

    fetchExperience();
  }, []); // The empty array means this only runs once when the page loads

  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12">Professional Experience</h2>
        
        {/* Show a sleek loading message while pulling data */}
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
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400 block">{job.duration}</span>
                    
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">{job.location}</span>
                  </div>

                  <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                    <div className="md:hidden mb-3">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mr-2">{job.job_title}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">| {job.location}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{job.title}</h3>
                    <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">{job.company}</p>
                    
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {job.description}
                    </p>

                    {/* Check if skills exist before mapping to prevent errors */}
                    {job.skills && job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill, skillIndex) => (
                          <span 
                            key={skillIndex} 
                            className="px-3 py-1 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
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