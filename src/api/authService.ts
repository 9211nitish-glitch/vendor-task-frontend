import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/auth';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

// For Manual Email/Password
const register = (data: any) => {
  return axios.post(`${API_URL}/register`, data);
};

const login = (data: any) => {
  return axios.post(`${API_URL}/login`, data);
};

// For completing Google Sign-up
const completeGoogleRegistration = (formData: FormData) => {
  return axios.post(`${API_URL}/complete-google-registration`, formData);
};

// --- THESE FUNCTIONS WERE MISSING ---
const forgotPassword = (email: string) => {
  return axios.post(`${API_URL}/forgot-password`, { email });
};

const resetPassword = (token: string, password: string) => {
  return axios.put(`${API_URL}/reset-password/${token}`, { password });
};


const authService = {
  register,
  login,
  completeGoogleRegistration,
  forgotPassword, // Add this
  resetPassword,  // Add this
};

export default authService;