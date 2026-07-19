import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
//const API_URL = "http://localhost:8000/api";
console.log(API_URL)
export default function AdminExperience() {
  const { data: experience, isLoading } = useFetch("experience");

  // State for the form data[cite: 1]
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    start_date: "",
    end_date: "",
    description: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // NEW: State to track which item we are editing
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // NEW: Function to trigger when "Edit" is clicked
  const handleEditClick = (job) => {
    setEditingId(job.id); // Tell React we are in "Edit Mode" for this ID
    
    // Populate the form with the existing data
    setFormData({
      company: job.company,
      title: job.title,
      start_date: job.start_date,
      end_date: job.end_date || "", // Handle null values safely
      description: job.description || ""
    });
  };

  // NEW: Function to cancel editing and clear the form
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ company: "", title: "", start_date: "", end_date: "", description: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    try {
      // If editingId exists, we use PUT and attach the ID to the URL. 
      // Otherwise, we use POST and the base URL.
      const method = editingId ? "PUT" : "POST";
      const endpoint = editingId ? `${API_URL}/experience/${editingId}` : `${API_URL}/experience`;

      const response = await fetch(endpoint, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(editingId ? "Experience updated successfully!" : "Experience added successfully!");
        setEditingId(null);
        setFormData({ company: "", title: "", start_date: "", end_date: "", description: "" });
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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      const response = await fetch(`${API_URL}/experience/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Deleted successfully!");
        window.location.reload(); 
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
            
            {/* Dynamic Title based on mode */}
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">
              {editingId ? "Edit Experience" : "Add New Experience"}
            </h2>
            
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
              
              <div className="flex gap-2 mt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
                >
                  {isSubmitting ? "Saving..." : (editingId ? "Update Database" : "Save to Database")}
                </button>
                
                {/* Cancel Button only shows up during edit mode */}
                {editingId && (
                  <button 
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex-1 py-3 bg-slate-500 text-white font-bold rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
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
                  <div key={job.id} className={`p-4 border rounded-lg flex justify-between items-center group transition-colors text-slate-900 dark:text-white ${editingId === job.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'}`}>
                    <div>
                      <h3 className="font-bold text-blue-500">{job.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{job.company} </p>
                      <p className="text-sm text-orange-500 dark:text-slate-400"> {job.start_date} ~ {job.end_date}</p>
                    </div>
                    <div className="flex gap-2">
                      {/* Wire up the Edit button */}
                      <button 
                        onClick={() => handleEditClick(job)}
                        className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition-colors"
                      >
                        Edit
                      </button>
                      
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