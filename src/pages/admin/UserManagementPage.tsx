import React, { useState, useEffect } from 'react';
import userService from '../../api/userService';
import { motion } from 'framer-motion';

interface User { id: number; name: string; email: string; is_blocked: boolean; }

const UserManagementPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        userService.getAllUsers().then(res => setUsers(res.data));
    }, []);

    const handleToggleBlock = async (userId: number, isCurrentlyBlocked: boolean) => {
        const action = isCurrentlyBlocked ? 'unblock' : 'block';
        if (!window.confirm(`Are you sure you want to ${action} this user?`)) return;
        try {
            await userService.toggleBlockUser(userId, !isCurrentlyBlocked);
            alert(`User has been ${action}ed.`);
            setUsers(users.map(u => u.id === userId ? { ...u, is_blocked: !isCurrentlyBlocked } : u));
        } catch (error) {
            alert('Failed to update user status.');
        }
    };

    return (
        <motion.div 
            className="bg-white p-6 rounded-xl shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="text-2xl font-semibold mb-4">User Management</h2>
            <div className="max-h-[75vh] overflow-y-auto">
                <ul className="space-y-2">
                    {users.map(user => (
                        <li key={user.id} className="flex justify-between items-center text-sm p-3 border-b rounded-lg hover:shadow-md hover:bg-gray-50 transition-all duration-200">
                            <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-gray-500">{user.email}</p>
                            </div>
                            <button 
                                onClick={() => handleToggleBlock(user.id, user.is_blocked)}
                                className={`px-3 py-1 text-xs text-white rounded-md transition transform active:scale-95 ${user.is_blocked ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
                            >
                                {user.is_blocked ? 'Unblock' : 'Block'}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

export default UserManagementPage;