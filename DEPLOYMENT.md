# Dating App Deployment Guide

This guide provides instructions for deploying the Dating App to a production environment.

## Prerequisites

- Node.js 18+ and npm installed
- MySQL or PostgreSQL database
- Domain name (optional but recommended)
- Server with SSH access (e.g., AWS EC2, DigitalOcean Droplet, etc.)

## Backend Deployment

### 1. Set up environment variables

Create a `.env.production` file in the `backend` directory with the following content:

```
# App Environment
NODE_ENV=production
PORT=3000

# Database Configuration
DATABASE_TYPE=mysql
DATABASE_HOST=your-db-host
DATABASE_PORT=3306
DATABASE_USERNAME=your-db-username
DATABASE_PASSWORD=your-db-password
DATABASE_NAME=your-db-name

# JWT Authentication
JWT_SECRET=your_super_secure_jwt_key
JWT_EXPIRES_IN=7d

# Cors Configuration
CORS_ORIGIN=https://your-frontend-domain.com

# Logging
LOG_LEVEL=info

# Upload Limits
MAX_FILE_SIZE=10mb
```

Make sure to replace the placeholders with your actual production values.

### 2. Build the NestJS application

```bash
cd backend
npm install
npm run build
```

### 3. Deploy using PM2 (Process Manager)

Install PM2 globally if you haven't:

```bash
npm install -g pm2
```

Create a PM2 ecosystem file `ecosystem.config.js` in the backend directory:

```javascript
module.exports = {
  apps: [
    {
      name: 'dating-app-backend',
      script: 'dist/main.js',
      instances: 'max',
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
      },
    },
  ],
};
```

Start the application with PM2:

```bash
pm2 start ecosystem.config.js --env production
```

Configure PM2 to start on system boot:

```bash
pm2 startup
pm2 save
```

### 4. Set up a reverse proxy with Nginx

Install Nginx:

```bash
sudo apt update
sudo apt install nginx
```

Create a new Nginx site configuration:

```bash
sudo nano /etc/nginx/sites-available/dating-app-backend
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site and restart Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/dating-app-backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Set up HTTPS with Certbot

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx
```

Obtain an SSL certificate:

```bash
sudo certbot --nginx -d api.your-domain.com
```

## Frontend Deployment

### 1. Set up environment variables

Create a `.env.production` file in the `frontend` directory:

```
NEXT_PUBLIC_API_URL=https://api.your-domain.com
```

### 2. Build the Next.js application

```bash
cd frontend
npm install
npm run build
```

### 3. Deploy with Vercel (Recommended)

The simplest way to deploy the Next.js frontend is using Vercel:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the repository in the Vercel dashboard
3. Configure the environment variables
4. Deploy the application

### Alternative: Manual Deployment

If you prefer manual deployment:

1. Install PM2 if you haven't already:

```bash
npm install -g pm2
```

2. Create a PM2 ecosystem file:

```javascript
module.exports = {
  apps: [
    {
      name: 'dating-app-frontend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 'max',
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
};
```

3. Start the application:

```bash
pm2 start ecosystem.config.js --env production
```

4. Set up Nginx as a reverse proxy:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

5. Set up HTTPS with Certbot:

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## Docker Deployment (Optional)

For containerized deployment, you can use Docker and Docker Compose:

### 1. Create a Dockerfile for the backend

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./

EXPOSE 3000

CMD ["node", "dist/main.js"]
```

### 2. Create a Dockerfile for the frontend

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

EXPOSE 3001

CMD ["npm", "start"]
```

### 3. Create a docker-compose.yml file

```yaml
version: '3'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    ports:
      - '3000:3000'
    env_file:
      - ./backend/.env.production
    depends_on:
      - db

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    restart: always
    ports:
      - '3001:3001'
    env_file:
      - ./frontend/.env.production
    depends_on:
      - backend

  db:
    image: mysql:8
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: dating_app_db
      MYSQL_USER: dating_app_user
      MYSQL_PASSWORD: dating_app_password
    volumes:
      - db_data:/var/lib/mysql
    ports:
      - '3306:3306'

volumes:
  db_data:
```

### 4. Deploy using Docker Compose

```bash
docker-compose -f docker-compose.yml up -d
```

## Monitoring and Logging

1. Set up application monitoring with PM2:

```bash
pm2 monit
```

2. View logs:

```bash
# Backend logs
pm2 logs dating-app-backend

# Frontend logs
pm2 logs dating-app-frontend
```

## Continuous Integration/Continuous Deployment (CI/CD)

Consider setting up a CI/CD pipeline using GitHub Actions, GitLab CI, or Jenkins to automate the deployment process.

## Security Considerations

- Make sure to use strong, unique passwords
- Regularly update your dependencies
- Keep your server OS and software up-to-date
- Consider implementing rate limiting
- Set up proper database backups
- Use a Web Application Firewall (WAF)
- Monitor for unusual activities