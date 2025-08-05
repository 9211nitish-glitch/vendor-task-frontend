import React, { useState } from 'react';
import { useNavigate, Outlet, Link, useLocation } from 'react-router-dom';

const Sidebar = ({ handleLogout }: { handleLogout: () => void }) => {
    const location = useLocation();
    const navLinks = [
        { path: '/dashboard/tasks', name: 'My Tasks' },
        { path: '/dashboard/packages', name: 'Packages' },
        { path: '/dashboard/stats', name: 'My Stats' },
        { path: '/dashboard/referrals', name: 'My Referrals' },
        { path: '/dashboard/profile', name: 'My Profile' },
    ];

    return (
        <div className="w-64 bg-slate-900 text-gray-300 flex-shrink-0 flex-col p-4 flex h-full">
            <h1 className="text-2xl font-bold mb-8 text-white">Vendor Panel</h1>
            <nav className="flex-grow space-y-2">
                {navLinks.map(link => (
                    <Link 
                        key={link.path}
                        to={link.path} 
                        className={`flex items-center py-2.5 px-4 rounded-lg transition duration-200 ${
                            location.pathname.startsWith(link.path) ? 'bg-indigo-600/30 text-white' : 'hover:bg-slate-700/50'
                        }`}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
            <button onClick={handleLogout} className="flex items-center text-left w-full mt-4 py-2.5 px-4 rounded-lg transition duration-200 text-red-400 hover:bg-red-500/20">
                Logout
            </button>
        </div>
    );
};

const VendorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-800 text-gray-200">
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black opacity-50 z-20 md:hidden"></div>}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-30`}>
        <Sidebar handleLogout={handleLogout} />
      </div>
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 rounded-md text-gray-400 hover:bg-slate-700 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <Outlet />
      </main>
    </div>
  );
};

export default VendorDashboard;