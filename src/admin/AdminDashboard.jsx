import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import Contacts from './Contacts';
import Inquiries from './Inquiries';
import Portfolio from './Portfolio';
import Admins from './Admins';
import Subscribers from './Subscribers'; // Import the new component
import { 
  Home, 
  Users, 
  FileText, 
  Briefcase, 
  LogOut, 
  BarChart3,
  Mail,
  Menu,
  MailCheck // Import the icon for subscribers
} from 'lucide-react';

// Use environment variable for the API URL
const API_URL = "https://corexifybackend.onrender.com";
const AdminDashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 1024);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const adminData = localStorage.getItem('adminUser');

    if (!token || !adminData) {
      navigate('/admin/login');
      return;
    }

    try {
      setAdmin(JSON.parse(adminData));
    } catch (error) {
      localStorage.clear();
      navigate('/admin/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!admin) {
    return null; // Return null while redirecting
  }

  const isSuperAdmin = admin.is_super_admin;

  // --- UPDATED: Added "Subscribers" to the navigation ---
  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: Home },
    { path: '/admin/contacts', label: 'Contacts', icon: Mail },
    { path: '/admin/inquiries', label: 'Inquiries', icon: FileText },
    { path: '/admin/subscribers', label: 'Subscribers', icon: MailCheck },
    { path: '/admin/portfolio', label: 'Portfolio', icon: Briefcase },
    ...(isSuperAdmin ? [{ path: '/admin/admins', label: 'Admin Users', icon: Users }] : [])
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex text-gray-200">
      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-gray-800/80 backdrop-blur-lg p-6 flex flex-col transition-transform duration-300 z-20 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-white text-xl font-bold">Admin Panel</h1>
          </div>
        </div>
        
        <nav className="space-y-2 flex-grow">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-lg transition-all duration-200 group cursor-pointer ${isActive ? 'bg-purple-600/20 text-white' : ''}`}
              >
                <Icon size={20} className={`mr-3 ${isActive ? 'text-purple-400' : 'text-gray-400'}`} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-auto space-y-4">
          <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700/50">
            <div className="flex items-center mb-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                {admin.name ? admin.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div>
                <p className="text-white text-sm font-medium truncate">{admin.name || 'Admin User'}</p>
                <p className="text-gray-400 text-xs truncate">{admin.email}</p>
              </div>
            </div>
            {isSuperAdmin && (
              <span className="inline-block px-2 py-1 bg-purple-900/40 text-purple-300 text-xs rounded-full font-semibold">
                Super Admin
              </span>
            )}
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-3 text-gray-300 bg-gray-700/50 hover:bg-red-800/50 hover:text-white rounded-lg transition-colors border border-gray-600/30 cursor-pointer"
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 transition-all duration-300 lg:ml-64">
        <div className="p-6">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 mb-4 text-gray-400 bg-gray-800 rounded-md"
            aria-label="Toggle Sidebar"
          >
            <Menu size={24} />
          </button>
          
          {/* --- UPDATED: Added the Route for Subscribers --- */}
          <Routes>
            <Route index element={<DashboardHome admin={admin} />} />
            <Route path="dashboard" element={<DashboardHome admin={admin} />} />
            <Route path="contacts/*" element={<Contacts />} />
            <Route path="inquiries/*" element={<Inquiries />} />
            <Route path="subscribers/*" element={<Subscribers />} />
            <Route path="portfolio/*" element={<Portfolio />} />
            <Route path="admins/*" element={<Admins currentUser={admin} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

// Dashboard Home Component
const DashboardHome = ({ admin }) => {
  // --- UPDATED: Added subscribersCount to the state ---
  const [stats, setStats] = useState({
    contactsCount: 0,
    inquiriesCount: 0,
    portfolioCount: 0,
    adminsCount: 0,
    subscribersCount: 0
  });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`${API_URL}/admin/dashboard/stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const result = await response.json();
          setStats(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  // --- UPDATED: Added a card for Subscribers ---
  const statsCards = [
    { label: 'Total Contacts', value: stats.contactsCount, icon: Mail, color: 'text-blue-400' },
    { label: 'Project Inquiries', value: stats.inquiriesCount, icon: FileText, color: 'text-purple-400' },
    { label: 'Subscribers', value: stats.subscribersCount, icon: MailCheck, color: 'text-cyan-400' },
    { label: 'Portfolio Items', value: stats.portfolioCount, icon: Briefcase, color: 'text-green-400' },
    ...(admin.is_super_admin ? [{ label: 'Admin Users', value: stats.adminsCount, icon: Users, color: 'text-yellow-400' }] : [])
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-gray-400">Welcome back, {admin.name || 'Admin'}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">
                    {loadingStats ? '...' : stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-700/50 ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;