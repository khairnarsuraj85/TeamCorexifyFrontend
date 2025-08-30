// Import necessary hooks from React and icons from lucide-react
import React, { useState, useEffect } from 'react';
import { File, X, Trash2, Eye, User, Briefcase, Clock, FileText, Phone, Mail, MapPin } from 'lucide-react';

// Use an environment variable for the API URL, with a fallback for local development
const API_URL = "https://corexifybackend.onrender.com";

// The main component for managing project inquiries
const Inquiries = () => {
  // --- STATE MANAGEMENT ---
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // State for the main "Details" modal
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  // State for the nested "View Files" modal
  const [selectedInquiryFiles, setSelectedInquiryFiles] = useState([]);
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);

  // --- HELPER FUNCTIONS ---
  const formatDate = (timestamp) => {
    if (!timestamp || !timestamp._seconds) return 'N/A';
    return new Date(timestamp._seconds * 1000).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`${API_URL}/admin/inquiries`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setInquiries(data.data);
        } else {
          setError('Failed to fetch inquiries.');
        }
      } catch (err) {
        setError('Network error. Is the backend server running?');
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  // --- CRUD FUNCTIONS ---
  const updateStatus = async (inquiryId, status) => {
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/admin/inquiries/${inquiryId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      setInquiries(inquiries.map(inquiry =>
        inquiry.id === inquiryId ? { ...inquiry, status } : inquiry
      ));
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status.');
    }
  };

  const deleteInquiry = async (inquiryId) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/admin/inquiries/${inquiryId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setInquiries(inquiries.filter(inquiry => inquiry.id !== inquiryId));
    } catch (err) {
      console.error('Error deleting inquiry:', err);
      alert('Failed to delete inquiry.');
    }
  };

  // --- MODAL CONTROLS ---
  const openDetailsModal = (inquiry) => {
    setSelectedInquiry(inquiry);
    setIsDetailsModalOpen(true);
  };
  
  const openFileModal = (files) => {
    setSelectedInquiryFiles(files);
    setIsFileModalOpen(true);
  };

  // --- RENDER LOGIC ---
  const statusColors = {
    new: 'bg-yellow-100 text-yellow-800',
    contacted: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-purple-100 text-purple-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  if (loading) return <div className="text-white text-center p-8">Loading inquiries...</div>;
  if (error) return <div className="text-red-400 bg-red-900/50 p-4 rounded-md text-center">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Project Inquiries</h1>
      {inquiries.length === 0 ? (
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <p className="text-gray-400">No project inquiries found.</p>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Contact Info</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Project Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="font-medium text-white">{inquiry.name}</div>
                    <a href={`mailto:${inquiry.email}`} className="text-gray-400 hover:underline">{inquiry.email}</a>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300">{inquiry.projectType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{formatDate(inquiry.created_at)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button onClick={() => openDetailsModal(inquiry)} className="flex items-center bg-blue-600/50 text-blue-300 hover:bg-blue-500/50 px-3 py-1 text-xs rounded-full">
                      <Eye size={14} className="mr-1" /> View
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <select
                      value={inquiry.status}
                      onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                      className={`px-2 py-1 text-xs font-semibold rounded-full border-0 focus:ring-0 cursor-pointer ${statusColors[inquiry.status] || 'bg-gray-100 text-gray-800'}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => deleteInquiry(inquiry.id)} className="flex items-center text-red-400 hover:text-red-300">
                      <Trash2 size={16} className="mr-1"/> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Details Modal */}
      {isDetailsModalOpen && selectedInquiry && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl border border-gray-700">
            <div className="p-4 flex justify-between items-center border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Inquiry Details</h3>
              <button onClick={() => setIsDetailsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
              {/* Personal Info */}
              <section>
                <h4 className="flex items-center text-md font-semibold text-purple-400 mb-3"><User size={18} className="mr-2" />Personal & Company Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><strong>Name:</strong><span className="ml-2 text-gray-300">{selectedInquiry.name}</span></div>
                  <div><strong>Email:</strong><span className="ml-2 text-gray-300">{selectedInquiry.email}</span></div>
                  <div><strong>Phone:</strong><span className="ml-2 text-gray-300">{selectedInquiry.phone}</span></div>
                  <div><strong>Company:</strong><span className="ml-2 text-gray-300">{selectedInquiry.company || 'N/A'}</span></div>
                  <div><strong>Location:</strong><span className="ml-2 text-gray-300">{`${selectedInquiry.city}, ${selectedInquiry.state}, ${selectedInquiry.country}`}</span></div>
                </div>
              </section>
              {/* Project Info */}
              <section>
                <h4 className="flex items-center text-md font-semibold text-purple-400 mb-3"><Briefcase size={18} className="mr-2" />Project Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><strong>Client Type:</strong><span className="ml-2 text-gray-300">{selectedInquiry.clientType}</span></div>
                  {selectedInquiry.clientType === 'Student' && (
                    <div><strong>Final Year Project:</strong><span className="ml-2 text-gray-300">{selectedInquiry.isFinalYearProject}</span></div>
                  )}
                  <div><strong>Project Domain:</strong><span className="ml-2 text-gray-300">{selectedInquiry.domain}</span></div>
                  <div><strong>Project Type:</strong><span className="ml-2 text-gray-300">{selectedInquiry.projectType}</span></div>
                </div>
              </section>
              {/* Timeline & Budget */}
              <section>
                <h4 className="flex items-center text-md font-semibold text-purple-400 mb-3"><Clock size={18} className="mr-2" />Timeline & Budget</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><strong>Start Date:</strong><span className="ml-2 text-gray-300">{selectedInquiry.startDate || 'N/A'}</span></div>
                  <div><strong>Timeline:</strong><span className="ml-2 text-gray-300">{selectedInquiry.timeline}</span></div>
                  <div className="md:col-span-2"><strong>Budget:</strong><span className="ml-2 text-gray-300">{selectedInquiry.budget}</span></div>
                </div>
              </section>
              {/* Message & Files */}
              <section>
                <h4 className="flex items-center text-md font-semibold text-purple-400 mb-3"><FileText size={18} className="mr-2" />Description & Attachments</h4>
                <p className="text-sm text-gray-300 bg-gray-900/50 p-3 rounded-md border border-gray-700">{selectedInquiry.message}</p>
                 {selectedInquiry.attached_files && selectedInquiry.attached_files.length > 0 && (
                    <div className="mt-4">
                        <button onClick={() => openFileModal(selectedInquiry.attached_files)} className="flex items-center bg-blue-600/50 text-blue-300 hover:bg-blue-500/50 px-4 py-2 text-sm rounded-full">
                           <Eye size={16} className="mr-2" /> View Attached Files ({selectedInquiry.attached_files.length})
                        </button>
                    </div>
                 )}
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Files Modal */}
      {isFileModalOpen && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700">
            <div className="p-4 flex justify-between items-center border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Attached Files</h3>
              <button onClick={() => setIsFileModalOpen(false)} className="text-gray-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-6 max-h-80 overflow-y-auto">
              {selectedInquiryFiles.length > 0 ? (
                <ul className="space-y-3">
                  {selectedInquiryFiles.map((fileUrl, index) => (
                    <li key={index}>
                      <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-gray-700/50 hover:bg-gray-700 rounded-md text-blue-400">
                        <File size={16} className="mr-3" />
                        <span className="truncate">File {index + 1}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No files were attached.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inquiries;