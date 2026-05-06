import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  registerDriver: (driverData) => apiClient.post('/auth/register-driver', driverData),
};

export const rideService = {
  scheduleRide: (rideData) => apiClient.post('/rides/schedule', rideData),
  getRide: (rideId) => apiClient.get(`/rides/${rideId}`),
  acceptRide: (rideId, responseData) => apiClient.post(`/rides/${rideId}/accept`, responseData),
  completeRide: (rideId, data) => apiClient.post(`/rides/${rideId}/complete`, data),
};

export const vehicleService = {
  addVehicle: (vehicleData) => apiClient.post('/vehicles/add', vehicleData),
  getVehicle: (vehicleId) => apiClient.get(`/vehicles/${vehicleId}`),
  updateMileage: (vehicleId, mileageData) => apiClient.post(`/vehicles/${vehicleId}/mileage`, mileageData),
  getMileageHistory: (vehicleId) => apiClient.get(`/vehicles/${vehicleId}/mileage-history`),
};

export default apiClient;
