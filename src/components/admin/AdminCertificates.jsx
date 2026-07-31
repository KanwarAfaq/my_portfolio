import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";

const API_URL = "http://localhost:8000/api";

export default function AdminCertificates() {
  const { data: certs, isLoading } = useFetch("certifications");

  // State matching your certificate fields 
  const [formData, setFormData] = useState({
    title: "",
    issuer: "",
    category: "",
    date: "",
    credential_id: "",
    skills: "", 
    verify_url: "",
    pdf_url: "",
    color: "#64748b" 
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = (cert) => {
    setEditingId(cert.id);
    setFormData({
      title: cert.title || "",
      issuer: cert.issuer || "",
      category: cert.category || "",
      date: cert.date || "",
      credential_id: cert.credential_id || "",
      skills: cert.skills || "",
      verify_url: cert.verify_url || "",
      pdf_url: cert.pdf_url || "",
      color: cert.color || "#64748b"
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "", issuer: "", category: "", date: "", credential_id: "", skills: "", verify_url: "", pdf_url: "", color: "#64748b" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    try {
      const method = editingId ? "PUT" : "POST";
      const endpoint = editingId ? `${API_URL}/certifications/${editingId}` : `${API_URL}/certifications`;

      const response = await fetch(endpoint, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(editingId ? "Certificate updated successfully!" : "Certificate added successfully!");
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
    if (!window.confirm("Are you sure you want to delete this certificate?")) return;

    try {
      const response = await fetch(`${API_URL}/certifications/${id}`, { method: "DELETE" });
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white border-l-2 border-slate-300 pl-4">Manage Certificates</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE: The Form */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 h-fit">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">
              {editingId ? "Edit Certificate" : "Add New Certificate"}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-900 dark:text-white">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. AWS Certified" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Issuer</label>
                  <input type="text" name="issuer" value={formData.issuer} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Amazon Web Services" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <input type="text" name="category" value={formData.category} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Cloud" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Issue Date</label>
                  <input type="text" name="date" value={formData.date} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="e.g. Oct 2023" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Theme Color</label>
                  <input type="color" name="color" value={formData.color} onChange={handleChange} className="w-full h-10 p-1 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent cursor-pointer" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Credential ID (Optional)</label>
                  <input type="text" name="credential_id" value={formData.credential_id} onChange={handleChange} className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Skills (Comma separated)</label>
                  <input type="text" name="skills" value={formData.skills} onChange={handleChange} required className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="React, Node, CSS" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Verify URL (Optional)</label>
                  <input type="url" name="verify_url" value={formData.verify_url} onChange={handleChange} className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">PDF URL (Optional)</label>
                  <input type="url" name="pdf_url" value={formData.pdf_url} onChange={handleChange} className="w-full p-2 border rounded-lg dark:bg-slate-900 dark:border-slate-700 bg-transparent" placeholder="https://..." />
                </div>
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

          {/* RIGHT SIDE: The List of Current Items */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Current Certificates</h2>
            
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                {certs && certs.map((cert) => (
                  <div key={cert.id} style={{ borderLeftColor: cert.color || "#64748b" }} className={`p-4 border-y border-r border-l-4 rounded-lg flex flex-col gap-2 transition-colors text-slate-900 dark:text-white ${editingId === cert.id ? 'bg-blue-50 dark:bg-blue-900/20' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{cert.title}</h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{cert.issuer} | {cert.category}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Issued: {cert.date} {cert.credential_id && `• ID: ${cert.credential_id}`}</p>
                      </div>
                      <div className="flex gap-2 flex-col sm:flex-row">
                        <button onClick={() => handleEditClick(cert)} className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition-colors">Edit</button>
                        <button onClick={() => handleDelete(cert.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors">Delete</button>
                      </div>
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