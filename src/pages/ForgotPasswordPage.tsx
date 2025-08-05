import React, { useState } from 'react';
import authService from '../api/authService';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await authService.forgotPassword(email);
            setMessage(res.data.message);
        } catch (error) {
            setMessage('An error occurred. Please try again.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <motion.div className="w-full max-w-md p-8 space-y-6 bg-gray-800/60 border border-gray-700 rounded-2xl shadow-lg" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-bold text-center">Reset Password</h1>
                <p className="text-center text-gray-400">Enter your email to receive a reset link.</p>
                {!message ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Your email address" className="w-full p-3 bg-gray-700 rounded border border-gray-600"/>
                        <button type="submit" className="w-full p-3 bg-blue-600 rounded-lg hover:bg-blue-700">Send Reset Link</button>
                    </form>
                ) : (
                    <p className="mt-4 text-center text-green-400 bg-green-900/50 p-4 rounded-lg">{message}</p>
                )}
                 <p className="text-sm text-center text-gray-400">
                    <Link to="/login" className="font-medium hover:underline">Back to Login</Link>
                </p>
            </motion.div>
        </div>
    );
};
export default ForgotPasswordPage;