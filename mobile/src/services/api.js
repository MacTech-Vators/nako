import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
};

export const rideService = {
  scheduleRide: (rideData) => apiClient.post('/rides/schedule', rideData),
  getRide: (rideId) => apiClient.get(`/rides/${rideId}`),
  acceptRide: (rideId, data) => apiClient.post(`/rides/${rideId}/accept`, data),
};

export default apiClient;
