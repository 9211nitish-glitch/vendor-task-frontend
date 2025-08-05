import axios from 'axios';

const API_URL = 'http://api.starsflock.in/api/payments';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: `Bearer ${token}` } };
};

const createOrder = (packageId: number) => {
  return axios.post(`${API_URL}/create-order`, { packageId }, getAuthHeaders());
};

const verifyPayment = (paymentData: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) => {
  return axios.post(`${API_URL}/verify-payment`, paymentData, getAuthHeaders());
};

const paymentService = {
  createOrder,
  verifyPayment,
};

export default paymentService;