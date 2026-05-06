# Azure Deployment Guide for Nako Shuttle System

## Prerequisites

- Azure subscription
- Azure CLI installed
- Docker installed
- Azure Container Registry
- Azure SQL Database or MySQL

## Architecture Overview

```
┌─────────────────┐
│   Azure CDN     │
└────────┬────────┘
         │
┌────────▼──────────────┐
│  Azure App Service    │
│   (Frontend - React)  │
└──────────────────────┘

┌─────────────────────────────────┐
│   Azure Container Instances     │
│   (Backend - Node.js/Express)   │
└──────────┬──────────────────────┘
           │
┌──────────▼──────────────┐
│   Azure SQL Database    │
│       (MySQL)           │
└─────────────────────────┘

┌─────────────────────────────────┐
│  Azure Storage Account          │
│  (Files, Images, Documents)     │
└─────────────────────────────────┘
```

## Step 1: Set Up Azure Resources

### 1.1 Create Resource Group

```bash
az group create --name nako-shuttle-rg --location eastus
```

### 1.2 Create Container Registry

```bash
az acr create --resource-group nako-shuttle-rg \
  --name nakoshuttleregistry \
  --sku Basic
```

### 1.3 Create MySQL Database

```bash
az mysql server create \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-db-server \
  --location eastus \
  --admin-user dbadmin \
  --admin-password YourSecurePassword123! \
  --sku-name B_Gen5_1
```

## Step 2: Build and Push Docker Images

### 2.1 Login to Container Registry

```bash
az acr login --name nakoshuttleregistry
```

### 2.2 Build Backend Image

```bash
docker build -t nako-shuttle-backend ./backend
docker tag nako-shuttle-backend nakoshuttleregistry.azurecr.io/nako-shuttle-backend:latest
docker push nakoshuttleregistry.azurecr.io/nako-shuttle-backend:latest
```

### 2.3 Build Frontend Image

```bash
docker build -t nako-shuttle-frontend ./frontend
docker tag nako-shuttle-frontend nakoshuttleregistry.azurecr.io/nako-shuttle-frontend:latest
docker push nakoshuttleregistry.azurecr.io/nako-shuttle-frontend:latest
```

## Step 3: Deploy Backend

### 3.1 Deploy Container Instance

```bash
az container create \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-backend \
  --image nakoshuttleregistry.azurecr.io/nako-shuttle-backend:latest \
  --port 5000 \
  --registry-login-server nakoshuttleregistry.azurecr.io \
  --registry-username <username> \
  --registry-password <password> \
  --environment-variables \
    DB_HOST=nako-shuttle-db-server.mysql.database.azure.com \
    DB_USER=dbadmin@nako-shuttle-db-server \
    DB_PASSWORD=YourSecurePassword123! \
    PORT=5000 \
    NODE_ENV=production
```

## Step 4: Deploy Frontend

### 4.1 Create App Service Plan

```bash
az appservice plan create \
  --name nako-shuttle-plan \
  --resource-group nako-shuttle-rg \
  --sku B1 \
  --is-linux
```

### 4.2 Create Web App

```bash
az webapp create \
  --resource-group nako-shuttle-rg \
  --plan nako-shuttle-plan \
  --name nako-shuttle-web \
  --runtime "NODE|18-lts"
```

### 4.3 Deploy Frontend

```bash
cd frontend
npm run build
az webapp deployment source config-zip \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-web \
  --src build.zip
```

## Step 5: Configure Environment Variables

### Backend

```bash
az container create update \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-backend \
  --set \
    AZURE_STORAGE_ACCOUNT=your_storage_account \
    AZURE_STORAGE_KEY=your_storage_key \
    JWT_SECRET=your_jwt_secret \
    GOOGLE_MAPS_API_KEY=your_maps_key
```

### Frontend

```bash
az webapp config appsettings set \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-web \
  --settings REACT_APP_API_URL=https://nako-shuttle-backend-url.azurecontainers.io
```

## Step 6: Set Up Database

```bash
# Connect to MySQL and run migrations
mysql -h nako-shuttle-db-server.mysql.database.azure.com \
  -u dbadmin@nako-shuttle-db-server -p

# Run migrations from backend
npm run migrate
```

## Step 7: Monitor and Scale

### Enable Auto-scaling for Backend

```bash
az monitor autoscale create \
  --resource-group nako-shuttle-rg \
  --resource nako-shuttle-backend \
  --resource-type "Microsoft.ContainerInstance/containerGroups" \
  --min-count 1 \
  --max-count 5 \
  --target-utilization-percentage 70
```

### Set Up Application Insights

```bash
az monitor app-insights component create \
  --app nako-shuttle-insights \
  --location eastus \
  --resource-group nako-shuttle-rg
```

## Step 8: Security Configuration

### 1. Enable HTTPS

```bash
az webapp config ssl bind \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-web \
  --certificate-thumbprint <thumbprint>
```

### 2. Configure Firewall Rules

```bash
az mysql server firewall-rule create \
  --resource-group nako-shuttle-rg \
  --server nako-shuttle-db-server \
  --name AllowAzureServices \
  --start-ip-address 0.0.0.0 \
  --end-ip-address 0.0.0.0
```

### 3. Use Key Vault for Secrets

```bash
az keyvault create \
  --resource-group nako-shuttle-rg \
  --name nako-shuttle-kv

az keyvault secret set \
  --vault-name nako-shuttle-kv \
  --name db-password \
  --value YourSecurePassword123!
```

## Step 9: Continuous Deployment

### Set Up GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Azure

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build and push backend
        run: |
          docker build -t nako-shuttle-backend ./backend
          docker tag nako-shuttle-backend nakoshuttleregistry.azurecr.io/nako-shuttle-backend:${{ github.sha }}
          docker push nakoshuttleregistry.azurecr.io/nako-shuttle-backend:${{ github.sha }}
      
      - name: Build and push frontend
        run: |
          docker build -t nako-shuttle-frontend ./frontend
          docker tag nako-shuttle-frontend nakoshuttleregistry.azurecr.io/nako-shuttle-frontend:${{ github.sha }}
          docker push nakoshuttleregistry.azurecr.io/nako-shuttle-frontend:${{ github.sha }}
```

## Cost Optimization

1. **Use Reserved Instances** for predictable workloads
2. **Enable Spot Instances** for non-critical components
3. **Use Azure DevOps** for CI/CD
4. **Monitor costs** with Azure Cost Management

## Troubleshooting

### Container won't start
```bash
az container logs --resource-group nako-shuttle-rg --name nako-shuttle-backend
```

### Database connection issues
```bash
az mysql server list --resource-group nako-shuttle-rg
az mysql server show --resource-group nako-shuttle-rg --name nako-shuttle-db-server
```

### Performance monitoring
```bash
az monitor metrics list \
  --resource /subscriptions/{subscription-id}/resourceGroups/nako-shuttle-rg/providers/Microsoft.ContainerInstance/containerGroups/nako-shuttle-backend
```

## Production Checklist

- [ ] Enable HTTPS/SSL
- [ ] Configure DNS
- [ ] Set up database backups
- [ ] Enable logging and monitoring
- [ ] Configure auto-scaling
- [ ] Set up alerts
- [ ] Test disaster recovery
- [ ] Configure CDN
- [ ] Set up rate limiting
- [ ] Enable security scanning

## Support

For deployment issues, check Azure documentation or contact support.
