import React, { useState, useEffect } from 'react';
import userService from '../../api/userService';
import { motion } from 'framer-motion';

interface Stat {
    status: string;
    count: number;
}

const StatsPage: React.FC = () => {
    const [stats, setStats] = useState<Stat[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // This is a placeholder for getting the user's own ID.
        // In a real app with global state (like Redux), you'd get this from the state.
        // For now, we decode it from the token.
        const token = localStorage.getItem('token');
        if (token) {
            const userId = JSON.parse(atob(token.split('.')[1])).user.id;
            userService.getTaskStats(userId)
                .then(res => setStats(res.data))
                .catch(err => console.error(err))
                .finally(() => setLoading(false));
        }
    }, []);
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Task History</h1>
            {loading ? <p>Loading stats...</p> :
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {stats.map((stat, index) => (
                        <motion.div 
                            key={index}
                            className="bg-white p-6 rounded-lg shadow-md text-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <p className="text-4xl font-bold text-blue-600">{stat.count}</p>
                            <p className="text-gray-500 capitalize mt-2">{stat.status} Tasks</p>
                        </motion.div>
                    ))}
                </div>
            }
        </div>
    );
};

export default StatsPage;