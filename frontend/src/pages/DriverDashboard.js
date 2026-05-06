import React, { useState, useEffect } from 'react';
import { rideService } from '../services/api';

const DriverDashboard = () => {
  const [upcomingRides, setUpcomingRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    accepted: 0,
    declined: 0,
    noResponse: 0,
    acceptanceRate: '0%',
  });

  useEffect(() => {
    // TODO: Fetch driver's upcoming rides and stats
    // fetchUpcomingRides();
  }, []);

  const handleAcceptRide = async (rideId) => {
    setLoading(true);
    try {
      await rideService.acceptRide(rideId, {
        location: { latitude: 0, longitude: 0 },
        estimatedArrival: 5,
      });
      // TODO: Update ride status in UI
    } catch (err) {
      console.error('Failed to accept ride', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="driver-dashboard p-8">
      <h1 className="text-2xl font-bold mb-6">Driver Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-100 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-green-600">{stats.accepted}</div>
          <div className="text-sm text-gray-600">Accepted Rides</div>
        </div>
        <div className="bg-red-100 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-red-600">{stats.declined}</div>
          <div className="text-sm text-gray-600">Declined Rides</div>
        </div>
        <div className="bg-yellow-100 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-yellow-600">{stats.noResponse}</div>
          <div className="text-sm text-gray-600">No Response</div>
        </div>
        <div className="bg-blue-100 rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.acceptanceRate}</div>
          <div className="text-sm text-gray-600">Acceptance Rate</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Upcoming Ride Requests</h2>
        {upcomingRides.length > 0 ? (
          <div className="space-y-4">
            {upcomingRides.map((ride) => (
              <div key={ride.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">{ride.client?.firstName} {ride.client?.lastName}</h3>
                    <p className="text-sm text-gray-600">Passengers: {ride.passengersCount}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">${ride.estimatedFare}</p>
                    <p className="text-sm text-gray-600">Estimated Fare</p>
                  </div>
                </div>
                <div className="mb-2">
                  <p className="text-sm">📍 Pickup: {ride.pickupLocation.address}</p>
                  <p className="text-sm">📍 Dropoff: {ride.dropoffLocation.address}</p>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Scheduled: {new Date(ride.pickupTime).toLocaleString()}
                </p>
                <button
                  onClick={() => handleAcceptRide(ride.id)}
                  disabled={loading}
                  className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                >
                  {loading ? 'Accepting...' : 'Accept Ride'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No upcoming ride requests</p>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
