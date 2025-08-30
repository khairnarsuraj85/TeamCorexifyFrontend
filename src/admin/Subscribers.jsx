import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

const API_URL = "https://corexifybackend.onrender.com";

const Subscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    // Handle Firestore's timestamp object format
    const date = timestamp._seconds ? new Date(timestamp._seconds * 1000) : new Date(timestamp);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const fetchSubscribers = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/subscribers`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setSubscribers(data.data || []);
      } else {
        setError('Failed to fetch subscribers.');
      }
    } catch (err) {
      setError('Network error. Could not connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const deleteSubscriber = async (subscriberId) => {
    if (!window.confirm('Are you sure you want to delete this subscriber?')) {
      return;
    }
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/admin/subscribers/${subscriberId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        // Refresh the list by filtering out the deleted subscriber
        setSubscribers(subscribers.filter(sub => sub.id !== subscriberId));
      } else {
        alert('Failed to delete subscriber.');
      }
    } catch (err) {
      alert('An error occurred while deleting the subscriber.');
    }
  };

  if (loading) return <div className="text-white text-center p-8">Loading subscribers...</div>;
  if (error) return <div className="text-red-400 bg-red-900/50 p-4 rounded-md text-center">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Newsletter Subscribers</h1>
      {subscribers.length === 0 ? (
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <p className="text-gray-400">No subscribers found.</p>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Email Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Subscription Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {subscribers.map((subscriber) => (
                <tr key={subscriber.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    <a href={`mailto:${subscriber.email}`} className="hover:underline">{subscriber.email}</a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {formatDate(subscriber.subscribed_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => deleteSubscriber(subscriber.id)} 
                      className="flex items-center text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={16} className="mr-1"/> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Subscribers;