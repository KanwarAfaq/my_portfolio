import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

export default function AdminDashboard() {
  // Fetch summaries of your data to display on the dashboard
  const { data: experience } = useFetch("experience");
  const { data: posts } = useFetch("posts");
  const { data: certificates } = useFetch("certifications");
  const { data: education } = useFetch("education");
  
  // NEW: Fetch hero/about data for the dashboard count
  const { data: hero } = useFetch("about");

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        
        <header className="flex justify-between items-center mb-12 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Control Panel</h1>
            <p className="text-slate-500 dark:text-slate-400">Manage your portfolio content</p>
          </div>
          <Link to="/" className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 rounded-lg font-medium transition-colors">
            View Live Site
          </Link>
        </header>

        {/* Dashboard Grid - Set to 3 columns so the 5 cards wrap nicely */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* NEW: Hero Profile Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
            <h2 className="text-xl font-bold mb-2">Hero Profile</h2>
            <p className="text-slate-500 mb-6">Active Profiles: {hero?.length || 0}</p>
            <Link to="/admin/hero" className="mt-auto text-center py-2.5 bg-rose-600 text-white rounded-lg hover:bg-rose-700 font-medium transition-colors">
              Manage Hero Profile
            </Link>
          </div>

          {/* Experience Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
            <h2 className="text-xl font-bold mb-2">Work Experience</h2>
            <p className="text-slate-500 mb-6">Total Entries: {experience?.length || 0}</p>
            <Link to="/admin/experience" className="mt-auto text-center py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
              Manage Experience
            </Link>
          </div>

          {/* Education & About Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
            <h2 className="text-xl font-bold mb-2">Education & About</h2>
            <p className="text-slate-500 mb-6">Total Entries: {education?.length || 0}</p>
            <Link to="/admin/about" className="mt-auto text-center py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors">
              Manage Education
            </Link>
          </div>

          {/* Certificates Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
            <h2 className="text-xl font-bold mb-2">Certifications</h2>
            <p className="text-slate-500 mb-6">Total Credentials: {certificates?.length || 0}</p>
            <Link to="/admin/certificates" className="mt-auto text-center py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors">
              Manage Certificates
            </Link>
          </div>

          {/* Blog Posts Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
            <h2 className="text-xl font-bold mb-2">Blog Articles</h2>
            <p className="text-slate-500 mb-6">Published Posts: {posts?.length || 0}</p>
            <Link to="/admin/posts" className="mt-auto text-center py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
              Manage Articles
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}