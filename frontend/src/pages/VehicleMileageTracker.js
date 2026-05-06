import React, { useState, useEffect } from 'react';
import { vehicleService } from '../services/api';

const VehicleMileageTracker = () => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [mileageHistory, setMileageHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // TODO: Fetch driver's vehicles
    // setVehicles(response.data);
  }, []);

  const handleViewHistory = async (vehicleId) => {
    setLoading(true);
    setError('');
    try {
      const response = await vehicleService.getMileageHistory(vehicleId);
      setMileageHistory(response.data);
      setSelectedVehicle(vehicleId);
    } catch (err) {
      setError('Failed to fetch mileage history');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vehicle-mileage-tracker p-8">
      <h1 className="text-2xl font-bold mb-6">Vehicle Mileage Tracker</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 p-4 mb-4">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Your Vehicles</h2>
          {vehicles.length > 0 ? (
            vehicles.map((vehicle) => (
              <div key={vehicle.id} className="border-b pb-4 mb-4">
                <h3 className="font-bold">{vehicle.make} {vehicle.model}</h3>
                <p className="text-sm text-gray-600">Plate: {vehicle.plateNumber}</p>
                <p className="text-sm text-gray-600">Current Mileage: {vehicle.currentMileage} km</p>
                <button
                  onClick={() => handleViewHistory(vehicle.id)}
                  className="bg-blue-600 text-white p-2 rounded mt-2 hover:bg-blue-700"
                >
                  View Mileage History
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No vehicles added yet</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Mileage History</h2>
          {loading ? (
            <p>Loading...</p>
          ) : mileageHistory.length > 0 ? (
            <div className="space-y-4">
              {mileageHistory.map((record) => (
                <div key={record.id} className="border-b pb-4">
                  <p className="text-sm font-semibold">{new Date(record.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm">Start: {record.startMileage} km</p>
                  <p className="text-sm">End: {record.endMileage} km</p>
                  <p className="text-sm font-semibold">Distance: {record.mileageCovered} km</p>
                  {record.maintenanceAlert && (
                    <p className="text-red-600 font-semibold text-sm mt-2">⚠️ {record.alertMessage}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Select a vehicle to view history</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleMileageTracker;
