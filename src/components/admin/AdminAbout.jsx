import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch"; //[cite: 2]

const API_URL = "http://localhost:8000/api";

export default function AdminAbout() {
  const { data: education, isLoading } = useFetch("education"); //[cite: 2]

  // Form state matches your database columns[cite: 2]
  const [formData, setFormData] = useState({
    school_name: "", //[cite: 2]
    degree: "", //[cite: 2]
    duration: "", //[cite: 2]
    status: "", //[cite: 2]
    about: "" //[cite: 2]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditClick = (edu) => {
    setEditingId(edu.id);
    setFormData({
      school_name: edu.school_name, //[cite: 2]
      degree: edu.degree, //[cite: 2]
      duration: edu.duration, //[cite: 2]
      status: edu.status, //[cite: 2]
      about: edu.about //[cite: 2]
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ school_name: "", degree: "", duration: "", status: "", about: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    try {
      const method = editingId ? "PUT" : "POST";
      const endpoint = editingId ? `${API_URL}/education/${editingId}` : `${API_URL}/education`;

      const response = await fetch(endpoint, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(editingId ? "Education updated successfully!" : "Education added successfully!");
        setEditingId(null);
        setFormData({ school_name: "", degree: "", duration: "", status: "", about: "" });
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
    if (!window.confirm("Are you sure you want to delete this education entry?")) return;

    try {
      const response = await fetch(`${API_URL}/education/${id}`, {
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white border-l-2 border-slate-300 pl-4">Manage Education & About</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE: The Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">
              {editingId ? "Edit Education" : "Add New Education"}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-900 dark:text-white">
              <div>
                <label className="block text-sm font-medium mb-1">School Name</label>
                <input 
                  type="text" name="school_name" value={formData.school_name} onChange={handleChange} required
                  className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. University of Example" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Degree</label>
                <input 
                  type="text" name="degree" value={formData.degree} onChange={handleChange} required
                  className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. B.S. Computer Science" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Duration</label>
                  <input 
                    type="text" name="duration" value={formData.duration} onChange={handleChange} required
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. 2020 - 2024" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <input 
                    type="text" name="status" value={formData.status} onChange={handleChange} required
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Graduated, Pursuing" 
                  />
                </div>
              </div>
              
              <div>
                  <label className="block text-sm font-medium mb-1">About Text (Biography paragraph)</label>
                  <textarea 
                    name="about" value={formData.about} onChange={handleChange} required rows="4"
                    className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="Write your biography text here..." 
                  />
              </div>
              
              <div className="flex gap-2 mt-4">
                <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors">
                  {isSubmitting ? "Saving..." : (editingId ? "Update Database" : "Save to Database")}
                </button>
                {editingId && (
                  <button type="button" onClick={handleCancelEdit} className="flex-1 py-3 bg-slate-500 text-white font-bold rounded-lg hover:bg-slate-600 transition-colors">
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
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">
                {education && education.map((edu) => ( //[cite: 2]
                  <div key={edu.id} className={`p-4 border rounded-lg flex flex-col gap-3 transition-colors text-slate-900 dark:text-white ${editingId === edu.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'}`}>
                    <div>
                      <h3 className="font-bold text-indigo-500">{edu.school_name}</h3>
                      <p className="text-sm font-medium">{edu.degree}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{edu.duration} | {edu.status}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{edu.about}</p>
                    </div>
                    <div className="flex gap-2 self-end">
                      <button onClick={() => handleEditClick(edu)} className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition-colors">Edit</button>
                      <button onClick={() => handleDelete(edu.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors">Delete</button>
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