// src/pages/admin/Portfolio.js

import React, { useState, useEffect } from 'react';
import { Edit, Trash2 } from 'lucide-react';

// Define the base URL for your backend API. It's good practice to use environment variables.
const API_URL = "https://corexifybackend.onrender.com";

// Define the available categories to ensure consistency.
const projectCategories = [
  { value: 'web', label: 'Web Application' },
  { value: 'mobile', label: 'Mobile App' },
  { value: 'ai', label: 'AI & Machine Learning' },
];

const Portfolio = () => {
  // State to hold the list of portfolio items fetched from the backend.
  const [portfolioItems, setPortfolioItems] = useState([]);
  
  // State to manage the loading status while fetching data.
  const [loading, setLoading] = useState(true);
  
  // State to store any error messages from the API.
  const [error, setError] = useState('');
  
  // State to control the visibility of the add/edit form modal.
  const [showForm, setShowForm] = useState(false);
  
  // State to hold the item currently being edited. Null if creating a new item.
  const [editingItem, setEditingItem] = useState(null);

  // State for the form's input fields.
  const [formData, setFormData] = useState({
    title: '',
    category: 'web', // Default category
    description: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    status: 'Working', // Default status
  });

  // Separate states for file inputs to handle video and thumbnail uploads.
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  // Fetches all portfolio items from the backend API.
  const fetchPortfolio = async () => {
    try {
      // Retrieve the authentication token from local storage.
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/portfolio`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPortfolioItems(data.data || []); // Ensure data is an array
      } else {
        setError('Failed to fetch portfolio items.');
      }
    } catch (err) {
      setError('Network error. Could not connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  // The useEffect hook calls fetchPortfolio once when the component mounts.
  useEffect(() => {
    fetchPortfolio();
  }, []);

  // Resets the form to its initial, empty state.
  const resetForm = () => {
    setFormData({
      title: '',
      category: 'web',
      description: '',
      technologies: '',
      liveUrl: '',
      githubUrl: '',
      status: 'Working',
    });
    setVideoFile(null);
    setThumbnailFile(null);
    setEditingItem(null);
  };

  // Handles the form submission for both creating and updating items.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the browser's default form submission.

    // Validation: Require files only when creating a new item.
    if (!editingItem && (!videoFile || !thumbnailFile)) {
      alert("A video and a thumbnail file are required when creating a new item.");
      return;
    }

    // Use FormData to handle multipart/form-data, which is necessary for file uploads.
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (videoFile) data.append('videoFile', videoFile);
    if (thumbnailFile) data.append('thumbnailFile', thumbnailFile);

    // Determine the API endpoint and HTTP method based on whether we are editing or creating.
    const isEditing = !!editingItem;
    const url = isEditing ? `${API_URL}/admin/portfolio/${editingItem.id}` : `${API_URL}/admin/portfolio`;
    const method = isEditing ? 'PUT' : 'POST';
    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${token}` }, // No 'Content-Type', browser sets it for FormData
        body: data
      });

      if (response.ok) {
        setShowForm(false);
        resetForm();
        fetchPortfolio(); // Refresh the portfolio list
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to save portfolio item.');
      }
    } catch (err) {
      setError('An unexpected network error occurred.');
    }
  };
  
  // Pre-fills the form with data from the item to be edited.
  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      category: item.category || 'web',
      description: item.description || '',
      technologies: (item.technologies || []).join(', '), // Convert array to string for input
      liveUrl: item.liveUrl || '',
      githubUrl: item.githubUrl || '',
      status: item.status || 'Working'
    });
    setShowForm(true);
  };

  // Deletes a portfolio item after user confirmation.
  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/portfolio/${itemId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        fetchPortfolio(); // Refresh the list after deletion
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to delete portfolio item.');
      }
    } catch (err) {
      setError('An unexpected network error occurred.');
    }
  };

  // Conditional rendering for loading and error states.
  if (loading) return <div className="text-white text-center p-8">Loading portfolio...</div>;
  if (error) return <div className="text-red-400 bg-red-900/50 p-4 rounded-md text-center">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Portfolio Management</h1>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg"
        >
          Add New Item
        </button>
      </div>

      {/* Form Modal - rendered conditionally */}
      {showForm && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 p-6 rounded-lg w-full max-w-lg max-h-screen overflow-y-auto border border-gray-700">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingItem ? 'Edit Portfolio Item' : 'Add New Portfolio Item'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600" />
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600">
                  {projectCategories.map((cat) => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Status</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600">
                  <option value="Working">Working</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {formData.status === 'Completed' && (
                <input type="url" placeholder="Live URL (https://...)" value={formData.liveUrl} onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })} className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600" />
              )}
              
              <input type="url" placeholder="GitHub URL (https://...)" value={formData.githubUrl} onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })} className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600" />
              <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required rows={3} className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600" />
              <input type="text" placeholder="Technologies (comma-separated)" value={formData.technologies} onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} required className="w-full px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600" />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{editingItem ? 'Upload New Video (Optional)' : 'Upload Video*'}</label>
                <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files[0])} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-700"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{editingItem ? 'Upload New Thumbnail (Optional)' : 'Upload Thumbnail*'}</label>
                <input type="file" accept="image/*" onChange={(e) => setThumbnailFile(e.target.files[0])} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"/>
                {editingItem?.thumbnailUrl && !thumbnailFile && <img src={editingItem.thumbnailUrl} alt="Current thumbnail" className="w-24 h-auto mt-2 rounded-md border border-gray-600"/>}
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="px-4 py-2 text-gray-300 hover:text-white">Cancel</button>
                <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md">{editingItem ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Grid of existing portfolio items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioItems.map((item) => (
          <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg border border-gray-700 flex flex-col">
            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-48 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-purple-400 mb-2 capitalize">{item.category}</p>
              <p className="text-sm text-gray-300 mb-4 flex-grow">{item.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {(item.technologies || []).map((tech, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-700 text-xs text-gray-300 rounded-full">{tech}</span>
                ))}
              </div>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-700">
                 <span className={`text-xs font-bold px-2 py-1 rounded-full ${item.status === 'Completed' ? 'bg-green-600 text-white' : 'bg-yellow-500 text-gray-900'}`}>{item.status}</span>
                 <div className="flex space-x-4">
                    <button onClick={() => handleEdit(item)} className="text-indigo-400 hover:text-indigo-300 flex items-center text-sm"><Edit size={16} className="mr-1"/> Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-400 hover:text-red-300 flex items-center text-sm"><Trash2 size={16} className="mr-1"/> Delete</button>
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;