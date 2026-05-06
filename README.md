# Nako Shuttle System

A comprehensive e-hailing shuttle management system combining features from Uber and Bolt with advanced vehicle tracking, mileage monitoring, and scheduled ride management.

## 🎯 Key Features

### Client Features
- **Schedule Rides in Advance**: Book shuttles days in advance with specific pickup times
- **Real-time Driver Updates**: Receive notifications when drivers accept your ride
- **Ride Tracking**: Track driver location in real-time
- **Rating & Reviews**: Rate drivers and leave feedback
- **Ride History**: View all past rides and re-book favorite routes
- **Multiple Passengers**: Support for group bookings (1-8 passengers)
- **Special Requests**: Add accessibility needs, luggage, or other requirements

### Driver Features
- **Ride Request Management**: Accept or decline incoming ride requests
- **Response Analytics**: Track acceptance rate and response time metrics
- **Real-time Location Sharing**: Share live location with clients
- **Vehicle Management**: Register and manage multiple vehicles
- **Earnings Dashboard**: Monitor daily, weekly, and monthly earnings
- **Automatic Notifications**: Get alerts for new ride requests

### Vehicle Management Features
- **Mileage Tracking**: Automatic mileage recording after each ride
- **Maintenance Alerts**: Get notified when maintenance is due
- **Vehicle Health Reports**: View service history and vehicle status
- **Document Management**: Store and manage registration, insurance, and inspection reports
- **Fuel Consumption**: Track fuel usage and efficiency
- **Multi-Vehicle Support**: Manage fleet of vehicles

### Admin Features
- **Driver Verification**: Approve/reject driver applications
- **System Monitoring**: Monitor all active rides and drivers
- **Revenue Analytics**: Track platform revenue and metrics
- **User Management**: Manage users, drivers, and support issues

## 🏗️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Real-time**: Socket.io
- **Authentication**: JWT
- **API Documentation**: RESTful API

### Frontend (Web)
- **Framework**: React 18
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Maps**: React Leaflet
- **Real-time**: Socket.io Client

### Mobile (React Native)
- **Framework**: React Native
- **Navigation**: React Navigation
- **Geolocation**: React Native Geolocation
- **Maps**: React Native Maps
- **Storage**: AsyncStorage

### Deployment
- **Cloud Platform**: Azure
- **Containerization**: Docker
- **Container Registry**: Azure Container Registry
- **Orchestration**: Azure Container Instances / App Service

## 📊 Database Schema

### Core Tables
1. **users** - User profiles (clients, drivers, admins)
2. **drivers** - Driver information and statistics
3. **vehicles** - Vehicle details and specifications
4. **rides** - Ride requests and completion details
5. **driver_responses** - Driver responses to ride requests
6. **mileage_tracking** - Vehicle mileage history
7. **reviews** - Ratings and reviews

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- MySQL 8.0+
- Git

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your configuration
npm run migrate
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local
npm start
```

### Mobile Setup

```bash
cd mobile
npm install
npm run start
# In another terminal
npm run android  # or npm run ios
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/register-driver` - Register as driver

### Rides
- `POST /api/rides/schedule` - Schedule a new ride
- `GET /api/rides/:rideId` - Get ride details
- `POST /api/rides/:rideId/accept` - Driver accepts ride
- `POST /api/rides/:rideId/complete` - Complete ride

### Vehicles
- `POST /api/vehicles/add` - Add vehicle
- `GET /api/vehicles/:vehicleId` - Get vehicle details
- `POST /api/vehicles/:vehicleId/mileage` - Update mileage
- `GET /api/vehicles/:vehicleId/mileage-history` - View mileage history

## 🔄 Real-time Events (Socket.io)

### Client Events
- `driver:online` - Notify driver is online
- `ride:new` - New ride request broadcast to drivers
- `driver:accepted` - Driver accepts client's ride

### Server Events
- `client:online` - Client comes online
- `ride:assigned` - Ride assigned to driver
- `maintenance:alert` - Vehicle maintenance alert
- `driver:location` - Driver location update

## 📋 Additional Features to Implement

1. **Payment Integration**
   - Stripe/Paypal integration
   - Wallet system
   - Automatic fare calculation

2. **Advanced Analytics**
   - Revenue reports
   - Driver performance metrics
   - Customer satisfaction scores

3. **Safety Features**
   - Emergency SOS button
   - Trip sharing with contacts
   - Driver background verification

4. **Notifications**
   - Push notifications
   - Email alerts
   - SMS updates

5. **Admin Dashboard**
   - Comprehensive analytics
   - User management
   - Support ticket system

6. **Surge Pricing**
   - Dynamic pricing based on demand
   - Peak hour management

## 🐳 Docker Deployment

### Build and Run Locally

```bash
# Backend
docker build -t nako-shuttle-backend ./backend
docker run -p 5000:5000 --env-file .env nako-shuttle-backend

# Frontend
docker build -t nako-shuttle-frontend ./frontend
docker run -p 3000:3000 nako-shuttle-frontend
```

## 🌐 Azure Deployment

See [AZURE_DEPLOYMENT.md](./docs/AZURE_DEPLOYMENT.md) for complete Azure deployment guide.

## 📚 Project Structure

```
nako/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── config/
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── redux/
│   │   └── utils/
│   ├── package.json
│   └── public/
├── mobile/
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   └── services/
│   ├── App.js
│   └── package.json
└── docs/

```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Team

- Nako Development Team

## 📞 Support

For support, email support@nakoshuttle.com or visit our website.

---

**Last Updated**: May 2026
**Version**: 1.0.0
