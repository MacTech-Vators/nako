import React from 'react';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-8">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Nako Shuttle</h1>
          <p className="text-xl mb-8">
            Schedule and manage your shuttle rides with real-time tracking and vehicle maintenance monitoring
          </p>

          <div className="features grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
            <div className="feature bg-white text-gray-800 p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">📅</div>
              <h3 className="text-xl font-bold mb-2">Schedule Ahead</h3>
              <p>Book your shuttle rides days in advance and let drivers respond to your request.</p>
            </div>

            <div className="feature bg-white text-gray-800 p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">🚗</div>
              <h3 className="text-xl font-bold mb-2">Vehicle Tracking</h3>
              <p>Track vehicle mileage in real-time and receive maintenance alerts automatically.</p>
            </div>

            <div className="feature bg-white text-gray-800 p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Reliable Service</h3>
              <p>Verified drivers with ratings and reviews for a safe and reliable experience.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
