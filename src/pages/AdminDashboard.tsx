import React, { useState } from 'react';
import { useNavigate, Outlet, Link, useLocation } from 'react-router-dom';

const AdminSidebar = ({ handleLogout }: { handleLogout: () => void }) => {
    const location = useLocation();
    const navLinks = [
        { path: '/admin/users', name: 'User Management' },
        { path: '/admin/packages', name: 'Package Management' },
        { path: '/admin/tasks', name: 'Task Management' },
        { path: '/admin/submissions', name: 'Review Submissions' },
        { path: '/admin/referrals', name: 'Referral Tree' },
    ];

    return (
        <div className="w-64 bg-gray-800 text-white flex-shrink-0 flex-col p-4 flex h-full">
            <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
            <nav className="flex-grow space-y-2">
                {navLinks.map(link => (
                    <Link 
                        key={link.path}
                        to={link.path} 
                        className={`flex items-center py-2.5 px-4 rounded transition duration-200 ${
                            location.pathname.startsWith(link.path) ? 'bg-gray-700' : 'hover:bg-gray-700'
                        }`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
            {/* LOGOUT BUTTON AT THE BOTTOM */}
            <button onClick={handleLogout} className="flex items-center text-left w-full mt-4 py-2.5 px-4 rounded transition duration-200 text-red-400 hover:bg-red-600 hover:text-white">
                Logout
            </button>
        </div>
    );
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"></div>}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-30`}>
          <AdminSidebar handleLogout={handleLogout} />
      </div>
      <main className="flex-1 p-6 sm:p-10 bg-gray-100 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 rounded-md text-gray-500 hover:bg-gray-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboard;