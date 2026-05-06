# API Documentation - Nako Shuttle System

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Request body:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "role": "client"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "client"
  },
  "token": "jwt_token"
}
```

### Login
**POST** `/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "user": {...},
  "token": "jwt_token"
}
```

### Register Driver
**POST** `/auth/register-driver` (Protected)

Request body:
```json
{
  "licenseNumber": "DL123456789",
  "licenseExpiry": "2025-12-31",
  "licenseDocument": "url_to_document"
}
```

Response (201):
```json
{
  "message": "Driver registered successfully",
  "driver": {
    "id": "uuid",
    "userId": "uuid",
    "licenseNumber": "DL123456789",
    "rating": 5.0,
    "isVerified": false
  }
}
```

---

## Ride Endpoints

### Schedule Ride
**POST** `/rides/schedule` (Protected - Client)

Request body:
```json
{
  "pickupLocation": {
    "latitude": 40.7128,
    "longitude": -74.0060,
    "address": "123 Main St, New York"
  },
  "dropoffLocation": {
    "latitude": 40.7589,
    "longitude": -73.9851,
    "address": "Times Square, New York"
  },
  "pickupTime": "2024-05-15T14:30:00Z",
  "passengersCount": 3,
  "estimatedFare": 25.50,
  "specialRequests": "Need wheelchair accessible vehicle"
}
```

Response (201):
```json
{
  "message": "Ride scheduled successfully",
  "ride": {
    "id": "uuid",
    "clientId": "uuid",
    "pickupTime": "2024-05-15T14:30:00Z",
    "status": "scheduled",
    "estimatedFare": 25.50
  },
  "driversNotified": 5
}
```

### Get Ride Details
**GET** `/rides/:rideId` (Protected)

Response (200):
```json
{
  "id": "uuid",
  "clientId": "uuid",
  "driverId": null,
  "pickupLocation": {...},
  "dropoffLocation": {...},
  "pickupTime": "2024-05-15T14:30:00Z",
  "status": "scheduled",
  "estimatedFare": 25.50,
  "client": {
    "id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1234567890"
  },
  "driver": null,
  "createdAt": "2024-05-15T10:00:00Z"
}
```

### Accept Ride
**POST** `/rides/:rideId/accept` (Protected - Driver)

Request body:
```json
{
  "location": {
    "latitude": 40.7200,
    "longitude": -74.0100
  },
  "estimatedArrival": 8
}
```

Response (200):
```json
{
  "message": "Ride accepted successfully",
  "response": {
    "id": "uuid",
    "rideId": "uuid",
    "driverId": "uuid",
    "responseStatus": "accepted",
    "respondedAt": "2024-05-15T10:05:00Z",
    "estimatedArrival": 8
  }
}
```

### Complete Ride
**POST** `/rides/:rideId/complete` (Protected - Driver)

Request body:
```json
{
  "actualFare": 26.75,
  "distance": 2.5,
  "duration": 12
}
```

Response (200):
```json
{
  "message": "Ride completed successfully"
}
```

### Get Driver Response Stats
**GET** `/rides/driver/stats/response` (Protected - Driver)

Response (200):
```json
{
  "accepted": 45,
  "declined": 5,
  "noResponse": 2,
  "totalResponses": 52,
  "acceptanceRate": "86.54"
}
```

---

## Vehicle Endpoints

### Add Vehicle
**POST** `/vehicles/add` (Protected - Driver)

Request body:
```json
{
  "plateNumber": "ABC-1234",
  "make": "Toyota",
  "model": "Hiace",
  "year": 2022,
  "color": "Silver",
  "capacity": 8,
  "vehicleType": "van",
  "registrationNumber": "REG-789456",
  "currentMileage": 45000
}
```

Response (201):
```json
{
  "message": "Vehicle added successfully",
  "vehicle": {
    "id": "uuid",
    "driverId": "uuid",
    "plateNumber": "ABC-1234",
    "make": "Toyota",
    "model": "Hiace",
    "currentMileage": 45000,
    "capacity": 8
  }
}
```

### Get Vehicle
**GET** `/vehicles/:vehicleId` (Protected)

Response (200):
```json
{
  "id": "uuid",
  "driverId": "uuid",
  "plateNumber": "ABC-1234",
  "make": "Toyota",
  "model": "Hiace",
  "year": 2022,
  "color": "Silver",
  "capacity": 8,
  "currentMileage": 45000,
  "maintenanceLastDate": "2024-01-15",
  "maintenanceNextDue": "2024-07-15"
}
```

### Update Mileage
**POST** `/vehicles/:vehicleId/mileage` (Protected - Driver)

Request body:
```json
{
  "currentMileage": 45125,
  "rideId": "uuid"
}
```

Response (200):
```json
{
  "message": "Mileage updated successfully",
  "vehicle": {...},
  "tracking": {
    "id": "uuid",
    "startMileage": 45000,
    "endMileage": 45125,
    "mileageCovered": 125,
    "maintenanceAlert": false
  },
  "maintenanceAlert": false
}
```

### Get Mileage History
**GET** `/vehicles/:vehicleId/mileage-history` (Protected)

Response (200):
```json
[
  {
    "id": "uuid",
    "vehicleId": "uuid",
    "rideId": "uuid",
    "startMileage": 45000,
    "endMileage": 45125,
    "mileageCovered": 125,
    "tripDate": "2024-05-15T14:30:00Z",
    "maintenanceAlert": false,
    "createdAt": "2024-05-15T15:45:00Z"
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided" or "Invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

API requests are rate-limited to **100 requests per 15 minutes** per IP address.

Headers returned:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## WebSocket Events

### Client Events (Emit)
- `driver:online` - Notify driver is online
- `client:online` - Notify client is online

### Server Events (Listen)
- `ride:new` - New ride request broadcast
- `driver:accepted` - Driver accepts ride
- `driver:location` - Driver location update
- `maintenance:alert` - Vehicle maintenance alert

### Example Usage (Socket.io)
```javascript
const socket = io('http://localhost:5000');

// Connect as driver
socket.emit('driver:online', driverId);

// Listen for new rides
socket.on('ride:new', (rideData) => {
  console.log('New ride request:', rideData);
});

// Connect as client
socket.emit('client:online', clientId);

// Listen for driver acceptance
socket.on('driver:accepted', (driverData) => {
  console.log('Driver accepted:', driverData);
});
```

---

## Pagination

Endpoints that return lists support pagination:

Query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 50)

Example:
```
GET /rides/history?page=2&limit=20
```

---

## Sorting

Supported endpoints accept sorting:

Query parameters:
- `sortBy` - Field to sort by
- `order` - `asc` or `desc`

Example:
```
GET /vehicles/mileage-history?sortBy=createdAt&order=desc
```

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test123!",
    "firstName": "Test",
    "lastName": "User",
    "phoneNumber": "+1234567890",
    "role": "client"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'

# Schedule Ride (with token)
curl -X POST http://localhost:5000/api/rides/schedule \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "pickupLocation": {...},
    "dropoffLocation": {...},
    "pickupTime": "2024-05-15T14:30:00Z",
    "passengersCount": 2,
    "estimatedFare": 25.50
  }'
```
