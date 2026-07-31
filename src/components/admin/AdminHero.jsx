import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

const API_URL = "http://localhost:8000/api";

export default function AdminHero() {
  const { data: aboutList, isLoading } = useFetch("about"); 

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    title: "",
    status_tag: "",
    location: "",
    email: "",
    phone: "",
    line_id: "",
    bio: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = (hero) => {
    setEditingId(hero.id);
    setFormData({
      first_name: hero.first_name || "",
      last_name: hero.last_name || "",
      title: hero.title || "",
      status_tag: hero.status_tag || "",
      location: hero.location || "",
      email: hero.email || "",
      phone: hero.phone || "",
      line_id: hero.line_id || "",
      bio: hero.bio || ""
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ first_name: "", last_name: "", title: "", status_tag: "", location: "", email: "", phone: "", line_id: "", bio: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    try {
      const method = editingId ? "PUT" : "POST";
      const endpoint = editingId ? `${API_URL}/about/${editingId}` : `${API_URL}/about`;

      const response = await fetch(endpoint, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(editingId ? "Profile updated successfully!" : "Profile added successfully!");
        handleCancelEdit();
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
    if (!window.confirm("Are you sure you want to delete this profile entry?")) return;

    try {
      const response = await fetch(`${API_URL}/about/${id}`, { method: "DELETE" });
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
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-center gap-4 mb-8">
          <Link to="/admin" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white border-l-2 border-slate-300 pl-4">Manage Hero Profile</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE: The Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">
              {editingId ? "Edit Profile Info" : "Add Profile Info"}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-900 dark:text-white">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Professional Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Full Stack Developer" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Status Tag</label>
                  <input type="text" name="status_tag" value={formData.status_tag} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Available for work" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Location</label>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. New York, USA" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Line ID</label>
                  <input type="text" name="line_id" value={formData.line_id} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
              </div>

              <div>
                  <label className="block text-sm font-medium mb-1">Bio</label>
                  <textarea name="bio" value={formData.bio} onChange={handleChange} required rows="3" className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
              </div>
              
              <div className="flex gap-2 mt-4">
                <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors">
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

          {/* RIGHT SIDE: Current Items */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Active Profile</h2>
            
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4">
                {aboutList && aboutList.map((hero) => (
                  <div key={hero.id} className={`p-4 border rounded-lg flex flex-col gap-2 transition-colors text-slate-900 dark:text-white ${editingId === hero.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-200 dark:border-slate-700'}`}>
                    <h3 className="font-bold text-xl">{hero.first_name} {hero.last_name}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{hero.title}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{hero.bio}</p>
                    <div className="text-xs text-slate-500 mt-2 space-y-1">
                      <p>Email: {hero.email} | Phone: {hero.phone} | Line: {hero.line_id}</p>
                      <p>Location: {hero.location} | Tag: {hero.status_tag}</p>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => handleEditClick(hero)} className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600">Edit</button>
                      <button onClick={() => handleDelete(hero.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600">Delete</button>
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