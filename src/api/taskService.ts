import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/tasks';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

const getMyTasks = () => {
  return axios.get(`${API_URL}/my-tasks`, getAuthHeaders());
};

// The createTask function now sends FormData
const createTask = (formData: FormData) => {
  return axios.post(API_URL, formData, {
    headers: {
      ...getAuthHeaders().headers,
      'Content-Type': 'multipart/form-data',
    },
  });
};

const assignTask = (taskId: number, assignmentData: { userId: number; durationInMinutes: number }) => {
  return axios.post(`${API_URL}/${taskId}/assign`, assignmentData, getAuthHeaders());
};

const submitTask = (taskId: number, file: File) => {
  const formData = new FormData();
  formData.append('submission', file);
  const token = localStorage.getItem('token');
  return axios.post(`${API_URL}/${taskId}/submit`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
  });
};

const skipTask = (taskId: number) => {
  return axios.post(`${API_URL}/${taskId}/skip`, {}, getAuthHeaders());
};

const acceptTask = (userTaskId: number) => {
  return axios.post(`${API_URL}/user-tasks/${userTaskId}/accept`, {}, getAuthHeaders());
};

const declineTask = (userTaskId: number) => {
  return axios.post(`${API_URL}/user-tasks/${userTaskId}/decline`, {}, getAuthHeaders());
};

const getAllSubmissions = () => {
  return axios.get(`${API_URL}/submissions`, getAuthHeaders());
};

const reviewSubmission = (userTaskId: number, status: 'approved' | 'rejected' | 'recorrection_pending', comments?: string) => {
  return axios.put(`${API_URL}/submissions/${userTaskId}`, { status, comments }, getAuthHeaders());
};

const getAllTasks = () => {
  return axios.get(API_URL, getAuthHeaders());
};

const updateTask = (taskId: number, taskData: { title: string, description: string }) => {
  return axios.put(`${API_URL}/${taskId}`, taskData, getAuthHeaders());
};

const deleteTask = (taskId: number) => {
  return axios.delete(`${API_URL}/${taskId}`, getAuthHeaders());
};

const taskService = {
  getMyTasks,
  createTask,
  assignTask,
  submitTask,
  skipTask,
  acceptTask,
  declineTask,
  getAllSubmissions,
  reviewSubmission,
  getAllTasks,
  updateTask,
  deleteTask,
};

export default taskService;