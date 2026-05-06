# Getting Started with Nako Shuttle

## Quick Start Guide

### What You'll Need

1. **For Development**: Git, Node.js 16+, MySQL 8+
2. **For Deployment**: Docker, Azure account
3. **For Mobile**: Android Studio/Xcode (optional)

### Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd nako

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install mobile dependencies
cd ../mobile
npm install
```

### Step 2: Configure Database

```bash
# Create database
mysql -u root -p
CREATE DATABASE nako_shuttle_db;
EXIT;

# Update backend/.env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=nako_shuttle_db
DB_USER=root
DB_PASSWORD=your_password
```

### Step 3: Run Services

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start

# Terminal 3: Mobile (optional)
cd mobile
npm run start
```

## User Roles

### Client
- Book shuttle rides
- View ride history
- Rate drivers
- Manage account

### Driver
- Accept ride requests
- View earnings
- Manage vehicle
- Track mileage

### Admin
- Monitor system
- Manage users
- View analytics
- Generate reports

## Key User Flows

### Booking a Ride (Client)
1. Login/Register
2. Go to "Schedule Ride"
3. Select pickup & dropoff locations
4. Choose date and time
5. Add special requests
6. Confirm booking
7. Wait for driver acceptance

### Accepting a Ride (Driver)
1. Login as driver
2. View incoming requests
3. Click "Accept Ride"
4. Navigate to pickup location
5. Pick up client
6. Complete ride
7. Confirm payment

### Vehicle Management (Driver)
1. Add vehicle details
2. Track mileage after rides
3. Receive maintenance alerts
4. View service history

## Common Tasks

### Reset Database
```bash
# Remove all data and recreate schema
npm run migrate:fresh
```

### View Logs
```bash
# Backend logs
tail -f logs/backend.log

# View socket connections
# Check console where npm run dev is running
```

### Test API Endpoints
```bash
# Using curl
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Database won't connect | Check MySQL is running, verify credentials in .env |
| Port already in use | Change PORT in .env or kill process using port |
| Socket.io not connecting | Ensure backend and frontend URLs match in SOCKET_CORS |
| Mobile app crashes | Check API_BASE_URL matches your backend server |

## Next Steps

1. Read [API Documentation](./API.md)
2. Review [Database Schema](./DATABASE.md)
3. Check [Security Guidelines](./SECURITY.md)
4. Deploy to [Azure](./AZURE_DEPLOYMENT.md)

## Support

- Issues? Check GitHub Issues
- Questions? Review documentation
- Need help? Contact: support@nakoshuttle.com
