import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/referrals';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

// For Admin
const getTree = () => {
  return axios.get(`${API_URL}/tree`, getAuthHeaders());
};

// For Vendor
const getMyTree = () => {
  return axios.get(`${API_URL}/my-tree`, getAuthHeaders());
};

const referralService = {
  getTree,
  getMyTree,
};

export default referralService;