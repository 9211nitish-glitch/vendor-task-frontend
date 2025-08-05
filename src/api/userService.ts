import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/users';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

const getMyProfile = () => {
  return axios.get(`${API_URL}/me`, getAuthHeaders()); // Assuming you have a route for this
};

const getMe = () => {
  return axios.get(`${API_URL}/me`, getAuthHeaders());
};

const updateProfile = (profileData: any) => {
  return axios.put(`${API_URL}/me/profile`, profileData, getAuthHeaders());
};

const updateProfilePicture = (formData: FormData) => {
  return axios.post(`${API_URL}/me/profile-picture`, formData, {
    headers: { ...getAuthHeaders().headers, 'Content-Type': 'multipart/form-data' }
  });
};

const getAllUsers = () => {
  return axios.get(API_URL, getAuthHeaders());
};

const getPackageStatus = () => {
  return axios.get(`${API_URL}/me/package-status`, getAuthHeaders());
};

const toggleBlockUser = (userId: number, is_blocked: boolean) => {
  return axios.put(`${API_URL}/${userId}/toggle-block`, { is_blocked }, getAuthHeaders());
};

const getTaskStats = (userId: number) => {
  return axios.get(`${API_URL}/${userId}/task-stats`, getAuthHeaders());
};

const getEligibleVendors = () => {
  return axios.get(`${API_URL}/eligible-vendors`, getAuthHeaders());
};

const userService = {
  getAllUsers,
  getPackageStatus,
  toggleBlockUser,
  getMyProfile,
  getMe,
  updateProfile,
  updateProfilePicture,
  getTaskStats,
  getEligibleVendors,
};

export default userService;