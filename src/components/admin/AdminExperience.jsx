import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

export default function AdminExperience() {
  const { data: experience, isLoading } = useFetch("experience");

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white border-l-2 border-slate-300 pl-4">Manage Experience</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE: The Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold mb-6">Add New Experience</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name</label>
                <input type="text" className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" placeholder="e.g. Google" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input type="text" className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" placeholder="e.g. Senior Developer" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input type="text" className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" placeholder="Jan 2022" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input type="text" className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700" placeholder="Present" />
                </div>
              </div>

              <button type="button" className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg mt-4 hover:bg-blue-700">
                Save to Database
              </button>
            </form>
          </div>

          {/* RIGHT SIDE: The List of Current Items */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold mb-6">Current Entries</h2>
            
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">
                {experience && experience.map((job) => (
                  <div key={job.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg flex justify-between items-center">
                    <div>
                      <h3 className="font-bold">{job.title}</h3>
                      <p className="text-sm text-slate-500">{job.company}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600">Edit</button>
                      <button className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}