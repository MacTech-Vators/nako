import React, { useState } from 'react';
import { rideService } from '../services/api';

const ScheduleRidePage = () => {
  const [formData, setFormData] = useState({
    pickupLocation: { latitude: 0, longitude: 0, address: '' },
    dropoffLocation: { latitude: 0, longitude: 0, address: '' },
    pickupTime: '',
    passengersCount: 1,
    specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes('Count') || name.includes('Time') ? value : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // TODO: Add Google Maps integration for location
      await rideService.scheduleRide({
        ...formData,
        estimatedFare: 0, // Will be calculated by backend
      });
      setSuccess('Ride scheduled successfully!');
      setFormData({
        pickupLocation: { latitude: 0, longitude: 0, address: '' },
        dropoffLocation: { latitude: 0, longitude: 0, address: '' },
        pickupTime: '',
        passengersCount: 1,
        specialRequests: '',
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to schedule ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="schedule-ride-page p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Schedule a Shuttle Ride</h1>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 p-4 mb-4">{error}</div>}
        {success && <div className="bg-green-100 border border-green-400 text-green-700 p-4 mb-4">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Pickup Location Address</label>
            <input
              type="text"
              name="pickupAddress"
              placeholder="Enter pickup address"
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Dropoff Location Address</label>
            <input
              type="text"
              name="dropoffAddress"
              placeholder="Enter dropoff address"
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Pickup Time</label>
            <input
              type="datetime-local"
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Number of Passengers</label>
            <input
              type="number"
              name="passengersCount"
              value={formData.passengersCount}
              onChange={handleChange}
              min="1"
              max="8"
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Special Requests</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              placeholder="Any special requests? (e.g., wheelchair accessible, large luggage)"
              className="w-full border rounded p-2"
              rows="3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Scheduling...' : 'Schedule Ride'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ScheduleRidePage;
