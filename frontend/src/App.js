import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import store from './redux/store';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ScheduleRidePage from './pages/ScheduleRidePage';
import DriverDashboard from './pages/DriverDashboard';
import VehicleMileageTracker from './pages/VehicleMileageTracker';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/schedule-ride" element={<ScheduleRidePage />} />
            <Route path="/driver-dashboard" element={<DriverDashboard />} />
            <Route path="/vehicle-mileage" element={<VehicleMileageTracker />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
