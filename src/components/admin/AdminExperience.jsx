import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

// 1. Define the base URL just like we did in your useFetch hook
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export default function AdminExperience() {
  // Fetch existing data
  const { data: experience, isLoading, refetch } = useFetch("experience");

  // 2. Create state variables for your form fields
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    start_date: "",
    end_date: "",
    description: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Handle typing in the form
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 4. The POST Function (Save to Database)
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop page from reloading
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/experience`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Convert our React state into the JSON blueprint FastAPI expects
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Experience added successfully!");
        // Clear the form
        setFormData({ company: "", title: "", start_date: "", end_date: "", description: "" });
        // Force a page reload to show the new data (or trigger a refetch if your hook supports it)
        window.location.reload(); 
      } else {
        const errorData = await response.json();
        alert("Failed to save: " + JSON.stringify(errorData));
      }
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Error connecting to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. The DELETE Function
  const handleDelete = async (id) => {
    // Add a confirmation box so you don't delete accidentally!
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      const response = await fetch(`${API_URL}/experience/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Deleted successfully!");
        window.location.reload(); // Reload to update the list
      } else {
        alert("Failed to delete.");
      }
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white border-l-2 border-slate-300 pl-4">Manage Experience</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE: The Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Add New Experience</h2>
            
            {/* Bind the form to our handleSubmit function */}
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-900 dark:text-white">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name</label>
                <input 
                  type="text" 
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" 
                  placeholder="e.g. Google" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" 
                  placeholder="e.g. Senior Developer" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input 
                    type="date" 
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" 
                    placeholder="Jan 2022" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input 
                    type="date" 
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" 
                    placeholder="Present" 
                  />
                </div>
                
              </div>
 <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <input 
                    type="text" 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" 
                    placeholder="Description" 
                  />
                </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg mt-4 hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
              >
                {isSubmitting ? "Saving..." : "Save to Database"}
              </button>
            </form>
          </div>

          {/* RIGHT SIDE: The List of Current Items */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Current Entries</h2>
            
            {isLoading ? (
              <div className="animate-pulse flex space-x-4">
                <div className="flex-1 space-y-4 py-1">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {experience && experience.map((job) => (
                  <div key={job.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg flex justify-between items-center group hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-slate-900 dark:text-white">
                    <div>
                      <h3 className="font-bold text-blue-500">{job.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{job.company} </p>
                      <p className="text-sm text-orange-500 dark:text-slate-400"> {job.start_date} ~ {job.end_date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition-colors">Edit</button>
                      
                      {/* Bind the delete button, passing the specific job ID */}
                      <button 
                        onClick={() => handleDelete(job.id)}
                        className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                
                {experience && experience.length === 0 && (
                  <p className="text-slate-500 text-center py-4">No experience entries found.</p>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}