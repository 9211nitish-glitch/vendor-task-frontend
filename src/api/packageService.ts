import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/packages';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

// --- THIS IS THE UPDATED INTERFACE ---
export interface PackageData {
  id?: number;
  name: string;
  price: number;
  task_limit: number;
  validity_days: number;
  solo_earn: number;
  dual_earn: number;
  kit_box_level: string | null;
  ig_limit_min: string;
  yt_limit_min: string;
}

const getAllPackages = () => {
  return axios.get<PackageData[]>(API_URL, getAuthHeaders());
};

const createPackage = (data: PackageData) => {
  return axios.post(API_URL, data, getAuthHeaders());
};

const updatePackage = (id: number, data: PackageData) => {
  return axios.put(`${API_URL}/${id}`, data, getAuthHeaders());
};

const deletePackage = (id: number) => {
  return axios.delete(`${API_URL}/${id}`, getAuthHeaders());
};

const packageService = {
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
};

export default packageService;