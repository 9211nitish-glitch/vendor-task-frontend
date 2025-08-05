import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import authService from '../api/authService';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await authService.register({ name, email, password });
      if(response.data.token){
        localStorage.setItem('token', response.data.token);
        navigate('/dashboard');
      }
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4" style={{backgroundImage: 'linear-gradient(to top, #1e3a8a, #3b82f6, #60a5fa)'}}>
      <motion.div className="w-full max-w-md p-8 space-y-4 bg-white/10 rounded-2xl shadow-2xl backdrop-blur-lg" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-center">Create Account</h1>
        <form onSubmit={handleRegister} className="space-y-3">
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder:text-white/70" />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder:text-white/70" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder:text-white/70" />
            <button type="submit" className="w-full py-3 font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-200 transition active:scale-95">Register</button>
        </form>
        {message && <p className="text-center text-red-300">{message}</p>}
        <p className="text-sm text-center text-white/80">
          Already have an account? <Link to="/login" className="font-medium hover:underline">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;