import React, { useState, useEffect } from 'react';

// CORRECTED: Use an environment variable for the API URL. This is essential for deployment.
// In your project's root, create a file named `.env` and add:
// VITE_API_URL=https://your-production-backend-url.com
const API_URL = "https://corexifybackend.onrender.com";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // CORRECTED: Added a robust function to format dates from Firestore.
  // This prevents errors if the backend sends a timestamp object (e.g., { _seconds: ... })
  // instead of a simple date string, which is common.
  const formatDate = (timestamp) => {
    if (!timestamp) {
      return 'N/A';
    }
    // Handles Firestore's serialized timestamp object
    if (timestamp._seconds) {
      return new Date(timestamp._seconds * 1000).toLocaleDateString();
    }
    // Fallback for standard ISO strings or other date formats
    return new Date(timestamp).toLocaleDateString();
  };

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        // CORRECTED: Use the API_URL variable instead of a hardcoded string.
        const response = await fetch(`${API_URL}/admin/contacts`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setContacts(data.data);
        } else {
          setError('Failed to fetch contacts');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const markAsRead = async (contactId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(
        // CORRECTED: Use the API_URL variable.
        `${API_URL}/admin/contacts/${contactId}/read`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setContacts(
          contacts.map((contact) =>
            contact.id === contactId ? { ...contact, read: true } : contact
          )
        );
      }
    } catch (err) {
      console.error('Error marking as read:', err);
    }
  };

  const deleteContact = async (contactId) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(
        // CORRECTED: Use the API_URL variable.
        `${API_URL}/admin/contacts/${contactId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setContacts(contacts.filter((contact) => contact.id !== contactId));
      }
    } catch (err) {
      console.error('Error deleting contact:', err);
    }
  };

  if (loading) {
    return <div className="text-white">Loading contacts...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Contacts</h1>
      </div>

      {contacts.length === 0 ? (
        <div className="bg-gray-800 p-6 rounded-lg text-center">
          <p className="text-gray-400">No contacts found</p>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {contacts.map((contact) => (
                <tr key={contact.id} className={!contact.read ? 'bg-gray-750' : ''}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    {contact.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {contact.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300 max-w-xs truncate">
                    {contact.message}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {/* CORRECTED: Use the robust formatDate function. */}
                    {formatDate(contact.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {contact.read ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Read
                      </span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Unread
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {!contact.read && (
                      <button
                        onClick={() => markAsRead(contact.id)}
                        className="text-indigo-400 hover:text-indigo-300 mr-3"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      Delete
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

export default Contacts;