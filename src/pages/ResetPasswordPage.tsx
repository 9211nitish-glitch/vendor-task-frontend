import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import authService from '../api/authService';
import { motion } from 'framer-motion';

const ResetPasswordPage: React.FC = () => {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) return setMessage('Invalid or missing token.');
        try {
            const res = await authService.resetPassword(token, password);
            setMessage(res.data.message + ' Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (error: any) {
            setMessage(error.response?.data?.message || 'Failed to reset password.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <motion.div className="w-full max-w-md p-8 space-y-6 bg-gray-800/60 border border-gray-700 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center">Enter New Password</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="New Password" className="w-full p-3 bg-gray-700 rounded border border-gray-600"/>
                    <button type="submit" className="w-full p-3 bg-blue-600 rounded-lg hover:bg-blue-700">Reset Password</button>
                </form>
                {message && <p className="mt-4 text-center text-green-400">{message}</p>}
            </motion.div>
        </div>
    );
};
export default ResetPasswordPage;