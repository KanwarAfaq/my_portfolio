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
    // Added border-t (border-top) and border-slate-200 to create a distinct line between sections
    <section id="experience" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-slate-900 mb-12">Professional Experience</h2>
        
        <div className="space-y-8">
          {jobs.map((job, index) => (
            <div 
              key={index} 
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                
                <div className="hidden md:block col-span-1 pt-1">
                  <span className="text-sm font-bold text-blue-600 block">{job.period}</span>
                  <span className="text-sm text-slate-500 font-medium block">{job.location}</span>
                </div>

                <div className="md:col-span-4 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="md:hidden mb-3">
                    <span className="text-sm font-bold text-blue-600 mr-2">{job.period}</span>
                    <span className="text-sm text-slate-500">| {job.location}</span>
                  </div>

                  {/* FIXED: Changed {title} to {job.title} */}
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{job.title}</h3>
                  <p className="text-lg font-medium text-slate-700 mb-4">{job.company}</p>
                  
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex} 
                        className="px-3 py-1 bg-white text-slate-600 border border-slate-200 rounded-lg text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}