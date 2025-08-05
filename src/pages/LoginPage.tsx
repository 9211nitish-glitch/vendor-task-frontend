import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import authService from '../api/authService';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await authService.login({ email, password });
      if (response.data.token) {
        const token = response.data.token;
        localStorage.setItem('token', token);
        const decodedToken = JSON.parse(atob(token.split('.')[1]));
        if (decodedToken && decodedToken.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Login failed.');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://api.starsflock.in/api/auth/google';
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4" style={{backgroundImage: 'radial-gradient(circle at top right, #3b82f6, transparent 40%), radial-gradient(circle at bottom left, #8b5cf6, transparent 40%)'}}>
      <motion.div className="w-full max-w-md p-8 space-y-6 bg-gray-800/60 border border-gray-700 rounded-2xl shadow-2xl backdrop-blur-lg" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center">
          <h1 className="text-4xl font-bold">Sign In</h1>
        </div>
        
        {message && <p className="text-center text-red-300 bg-red-900/50 p-3 rounded-lg">{message}</p>}
        
        <form onSubmit={handleManualLogin} className="space-y-4">
          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder:text-white/70 focus:ring-blue-500 focus:border-blue-500" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder:text-white/70 focus:ring-blue-500 focus:border-blue-500" />
          <div className="text-right text-sm">
            <Link to="/forgot-password" className="font-medium text-blue-400 hover:text-blue-300">Forgot password?</Link>
          </div>
          <button type="submit" className="w-full py-3 font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-200 transition active:scale-95">Sign In</button>
        </form>

        <div className="flex items-center justify-between">
            <span className="border-b w-1/5 lg:w-1/4 border-white/30"></span>
            <p className="text-xs text-center text-white/80 uppercase">or</p>
            <span className="border-b w-1/5 lg:w-1/4 border-white/30"></span>
        </div>

        <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center py-3 font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-200 transition">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google icon" className="w-6 h-6 mr-3" />
          Sign in with Google
        </button>
        
        <p className="text-sm text-center text-white/80">
          No account? <Link to="/register" className="font-medium hover:underline">Register now</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;