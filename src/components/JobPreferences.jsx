import { useFetch } from "../hooks/useFetch";

export default function JobPreferences() {
  // Data extracted from your resume
  const {data:job_search, isLoading, error}= useFetch("job_search");

  return (
    
    <section id="preferences" className="bg-white dark:bg-slate-900 py-16 border-t border-slate-200 dark:border-slate-700 ">
      {job_search.map((jobSearch, index) =>(

      <div key={index} className="mx-auto max-w-5xl px-6">
        
        <div className="mb-10">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Currently looking for</p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white ">Job Preferences</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700  bg-slate-50 dark:bg-slate-800/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Desired title
            </p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white ">
              {jobSearch.desired_title}
            </p>
          </div>
          
          <div className="rounded-xl border border-slate-200 dark:border-slate-700  bg-slate-50 dark:bg-slate-800/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Preffered Locations
            </p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white ">
              {jobSearch.locations.join(", ")}
            </p>
          </div>
          
          <div className="rounded-xl border border-slate-200 dark:border-slate-700  bg-slate-50 dark:bg-slate-800/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Remote work
            </p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white ">
              {jobSearch.remote ? "Open to remote" : "On-site only"}
            </p>
          </div>
          
          <div className="rounded-xl border border-slate-200 dark:border-slate-700  bg-slate-50 dark:bg-slate-800/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Availability
            </p>
            <p className="mt-1 font-bold text-slate-900 dark:text-white ">
              {jobSearch.availability}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {jobSearch.desired_roles.map((role) => (
            <span
              key={role}
              className="rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700"
            >
              {role}
            </span>
          ))}
        </div>
        
      </div>
      ))}
    </section>
  );
}