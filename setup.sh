#!/bin/bash

# Nako Shuttle System Setup Script

echo "🚀 Starting Nako Shuttle System Setup..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js is not installed. Please install Node.js 16+ first.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) found${NC}"

# Check MySQL
echo -e "${YELLOW}Checking MySQL installation...${NC}"
if ! command -v mysql &> /dev/null; then
    echo -e "${YELLOW}MySQL not found. You'll need to set up MySQL separately.${NC}"
else
    echo -e "${GREEN}✓ MySQL found${NC}"
fi

# Setup Backend
echo -e "${YELLOW}Setting up Backend...${NC}"
cd backend
npm install
cp .env.example .env
echo -e "${GREEN}✓ Backend configured${NC}"
cd ..

# Setup Frontend
echo -e "${YELLOW}Setting up Frontend...${NC}"
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local
echo -e "${GREEN}✓ Frontend configured${NC}"
cd ..

# Setup Mobile
echo -e "${YELLOW}Setting up Mobile...${NC}"
cd mobile
npm install
echo -e "${GREEN}✓ Mobile configured${NC}"
cd ..

echo -e "${GREEN}✓ Setup complete!${NC}"
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Update backend/.env with your database credentials"
echo "2. Run 'npm run dev' in the backend directory"
echo "3. Run 'npm start' in the frontend directory"
echo "4. For mobile: 'npm run android' or 'npm run ios'"
