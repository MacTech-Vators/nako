# Project Structure & Architecture

## Directory Layout

```
nako/
│
├── backend/                          # Node.js/Express backend
│   ├── src/
│   │   ├── models/                   # Database models
│   │   │   ├── User.js
│   │   │   ├── Driver.js
│   │   │   ├── Vehicle.js
│   │   │   ├── Ride.js
│   │   │   ├── MileageTracking.js
│   │   │   ├── DriverResponse.js
│   │   │   ├── Review.js
│   │   │   └── index.js
│   │   │
│   │   ├── controllers/              # Route handlers
│   │   │   ├── AuthController.js
│   │   │   ├── RideController.js
│   │   │   └── VehicleController.js
│   │   │
│   │   ├── services/                 # Business logic
│   │   │   ├── AuthService.js
│   │   │   ├── RideService.js
│   │   │   ├── VehicleService.js
│   │   │   └── DriverResponseService.js
│   │   │
│   │   ├── routes/                   # API routes
│   │   │   ├── auth.js
│   │   │   ├── rides.js
│   │   │   ├── vehicles.js
│   │   │   └── index.js
│   │   │
│   │   ├── middleware/               # Express middleware
│   │   │   └── auth.js               # JWT authentication
│   │   │
│   │   ├── config/                   # Configuration
│   │   │   └── database.js           # Sequelize configuration
│   │   │
│   │   ├── utils/                    # Utility functions
│   │   ├── index.js                  # Application entry point
│   │   └── socket.js                 # Socket.io setup
│   │
│   ├── package.json
│   ├── .env.example
│   ├── Dockerfile
│   └── README.md
│
├── frontend/                         # React web application
│   ├── src/
│   │   ├── components/               # Reusable React components
│   │   │   └── Navbar.js
│   │   │
│   │   ├── pages/                    # Page components
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── ScheduleRidePage.js
│   │   │   ├── DriverDashboard.js
│   │   │   └── VehicleMileageTracker.js
│   │   │
│   │   ├── services/                 # API services
│   │   │   └── api.js                # Axios API client
│   │   │
│   │   ├── redux/                    # State management
│   │   │   ├── store.js
│   │   │   ├── authSlice.js
│   │   │   └── rideSlice.js
│   │   │
│   │   ├── utils/                    # Utility functions
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── public/
│   │   └── index.html
│   │
│   ├── package.json
│   └── .env.example
│
├── mobile/                           # React Native mobile app
│   ├── src/
│   │   ├── screens/                  # Screen components
│   │   │   ├── HomeScreen.js
│   │   │   ├── BookRideScreen.js
│   │   │   ├── DriverDashboardScreen.js
│   │   │   └── ProfileScreen.js
│   │   │
│   │   ├── components/               # Reusable components
│   │   ├── services/                 # API services
│   │   │   └── api.js
│   │   │
│   │   └── utils/
│   │
│   ├── App.js
│   ├── package.json
│   └── android.json
│
├── docs/                             # Documentation
│   ├── README.md
│   ├── GETTING_STARTED.md
│   ├── API.md
│   ├── AZURE_DEPLOYMENT.md
│   ├── FEATURES_ROADMAP.md
│   ├── DATABASE.md
│   ├── ARCHITECTURE.md
│   └── SECURITY.md
│
├── docker-compose.yml                # Docker Compose configuration
├── setup.sh                          # Setup script for Linux/Mac
├── setup.bat                         # Setup script for Windows
├── .gitignore
├── .env.example
└── README.md                         # Main project README
```

---

## Technology Stack

### Backend
```
Node.js 18+
├── express (Web framework)
├── socket.io (Real-time communication)
├── sequelize (ORM)
├── mysql2 (Database driver)
├── jsonwebtoken (Authentication)
├── bcryptjs (Password hashing)
├── joi (Validation)
└── axios (HTTP client)
```

### Frontend
```
React 18
├── react-router-dom (Routing)
├── redux + @reduxjs/toolkit (State management)
├── axios (API communication)
├── socket.io-client (Real-time)
├── tailwindcss (Styling)
├── leaflet (Maps)
└── date-fns (Date utilities)
```

### Mobile
```
React Native 0.72
├── @react-navigation (Navigation)
├── react-native-maps (Maps)
├── react-native-geolocation (GPS)
├── axios (HTTP requests)
└── @react-native-async-storage (Local storage)
```

### Database
```
MySQL 8.0+
├── Users Table
├── Drivers Table
├── Vehicles Table
├── Rides Table
├── MileageTracking Table
├── DriverResponses Table
└── Reviews Table
```

### Deployment
```
Azure
├── Container Registry (Image storage)
├── App Service (Frontend hosting)
├── Container Instances (Backend hosting)
├── SQL Database (Managed MySQL)
├── Storage Account (File storage)
└── Key Vault (Secrets management)
```

---

## Data Flow Architecture

### Request Flow (REST API)
```
Client
   ↓
Frontend/Mobile App
   ↓
HTTP Request
   ↓
API Gateway / Express Server
   ↓
Authentication Middleware
   ↓
Route Handler (Controller)
   ↓
Business Logic (Service)
   ↓
Database Query (Model/ORM)
   ↓
MySQL Database
   ↓
Response with Data
```

### Real-time Flow (WebSocket)
```
Client Socket Connection
   ↓
Connect to Socket.io Server
   ↓
Emit Event (e.g., 'driver:online')
   ↓
Server Socket Handler
   ↓
Broadcast to Relevant Clients
   ↓
Update Client UI
```

---

## Authentication Flow

```
User Submits Credentials
        ↓
Validate Input
        ↓
Hash Password & Store (Register)
        ↓
Verify Password (Login)
        ↓
Generate JWT Token
        ↓
Return Token to Client
        ↓
Client Stores Token (localStorage)
        ↓
Include Token in API Requests
        ↓
Middleware Verifies Token
        ↓
Grant Access to Protected Routes
```

---

## Database Schema Relationships

```
Users (1) ──────────────── (Many) Drivers
  │                              │
  │                              │
  │                          (1) Vehicle (Many)
  │                              │
  │                          MileageTracking
  │
  (Many) Rides (1) ──────── (1) Driver
              │
              └─────────── (1) Vehicle
                            
                        DriverResponses
                              │
                        Reviews (Both Ways)
```

---

## API Endpoint Organization

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── POST /register-driver
│
├── /rides
│   ├── POST /schedule
│   ├── GET /:rideId
│   ├── POST /:rideId/accept
│   ├── POST /:rideId/complete
│   └── GET /driver/stats/response
│
└── /vehicles
    ├── POST /add
    ├── GET /:vehicleId
    ├── POST /:vehicleId/mileage
    └── GET /:vehicleId/mileage-history
```

---

## State Management (Redux)

```
Store
├── auth
│   ├── user
│   ├── token
│   ├── loading
│   └── error
│
└── ride
    ├── upcomingRides
    ├── currentRide
    ├── rideHistory
    ├── loading
    └── error
```

---

## Security Layers

```
1. Input Validation (Joi)
   ↓
2. Authentication (JWT)
   ↓
3. Authorization (Role-based)
   ↓
4. Rate Limiting
   ↓
5. HTTPS/TLS
   ↓
6. Database Encryption
```

---

## Error Handling

```
Client Request
   ↓
Try/Catch Block
   ↓
Validation Error? → Return 400
   ↓
Authentication Error? → Return 401
   ↓
Authorization Error? → Return 403
   ↓
Not Found? → Return 404
   ↓
Server Error? → Return 500
   ↓
Success? → Return 200/201
   ↓
Send JSON Response to Client
```

---

## Performance Optimization Strategy

1. **Frontend**
   - Code splitting with React.lazy()
   - Image optimization and lazy loading
   - Redux for efficient state management
   - Memoization of expensive computations

2. **Backend**
   - Database indexing
   - Query optimization
   - Caching layer (Redis optional)
   - Connection pooling

3. **Deployment**
   - CDN for static assets
   - Load balancing
   - Auto-scaling
   - Compression (gzip)

---

## Scalability Considerations

### Current Setup
- Single backend instance
- Single database instance
- Stateless API design

### Future Scaling
```
Multiple Backend Instances
        ↓
    Load Balancer
        ↓
    Database Replication
        ↓
    Redis Cache
        ↓
    Message Queue (optional)
        ↓
    Microservices (if needed)
```

---

## Deployment Pipeline

```
Development
    ↓
Git Push
    ↓
GitHub Actions CI/CD
    ↓
Run Tests
    ↓
Build Docker Images
    ↓
Push to Azure Container Registry
    ↓
Deploy to Azure
    ↓
Smoke Tests
    ↓
Production
```

---

Last Updated: May 2026
