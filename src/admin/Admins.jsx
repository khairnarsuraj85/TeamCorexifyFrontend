import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, CheckSquare, Square } from 'lucide-react';

const API_URL = "https://corexifybackend.onrender.com";

const Admins = ({ currentUser }) => { 
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    is_super_admin: false
  });

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    if (timestamp._seconds) {
      return new Date(timestamp._seconds * 1000).toLocaleDateString();
    }
    return new Date(timestamp).toLocaleDateString();
  };

  const fetchAdmins = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`${API_URL}/admin/admins`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setAdmins(data.data);
        } else {
          setError('Failed to fetch admin users');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // --- ADDED: Handler for form input changes ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    if (!formData.name || !formData.email || !formData.password) {
      setError("Name, email, and password are required.");
      return;
    }
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setShowForm(false);
        setFormData({ name: '', email: '', password: '', is_super_admin: false });
        fetchAdmins(); // Refresh the list
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to create admin user');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    }
  };

  const handleDelete = async (adminId) => {
    if (!window.confirm('Are you sure you want to delete this admin user?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/admins/${adminId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        setAdmins(admins.filter(admin => admin.id !== adminId));
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to delete admin user');
        alert(`Error: ${data.error}`); // Show specific error to the user
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    }
  };

  if (loading) return <div className="text-white">Loading admin users...</div>;
  if (error && !showForm) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Admin Users Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md cursor-pointer"
        >
          Add New Admin
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 p-6 rounded-lg w-full max-w-md border border-gray-700">
            <h2 className="text-xl font-bold text-white mb-4">Add Admin User</h2>
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* --- CORRECTED: Added missing form fields --- */}
              <div>
                <label className="text-sm text-gray-400">Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600"/>
              </div>
              <div>
                <label className="text-sm text-gray-400">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600"/>
              </div>
              <div>
                <label className="text-sm text-gray-400">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-700 text-white rounded-md border border-gray-600"/>
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="is_super_admin" name="is_super_admin" checked={formData.is_super_admin} onChange={handleChange} className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-purple-600 focus:ring-purple-500"/>
                <label htmlFor="is_super_admin" className="ml-2 text-sm text-gray-300">Assign as Super Admin</label>
              </div>
              {/* --- END CORRECTION --- */}

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => {setShowForm(false); setError('');}} className="px-4 py-2 text-gray-300 hover:text-white cursor-pointer">Cancel</button>
                <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md cursor-pointer">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Created</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {admins.map((admin) => (
              <tr key={admin.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{admin.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{admin.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {admin.is_super_admin ? (<span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">Super Admin</span>) : (<span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Admin</span>)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{formatDate(admin.created_at)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleDelete(admin.id)}
                    className="text-red-400 hover:text-red-300 disabled:text-gray-500 disabled:cursor-not-allowed cursor-pointer"
                    disabled={currentUser.id === admin.id}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admins;