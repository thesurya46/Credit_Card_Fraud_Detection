# 🚀 FraudShield AI - Deployment Guide

Complete guide for deploying FraudShield AI to various platforms and environments.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Build Process](#build-process)
3. [Environment Variables](#environment-variables)
4. [Platform-Specific Deployments](#platform-specific-deployments)
5. [Docker Deployment](#docker-deployment)
6. [Production Checklist](#production-checklist)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ Node.js 18+ installed
- ✅ Git repository initialized
- ✅ All dependencies installed (`npm install`)
- ✅ Application tested locally
- ✅ Environment variables configured
- ✅ Build process verified (`npm run build`)

---

## Build Process

### Development Build

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Access at http://localhost:5173
```

### Production Build

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview

# Output directory: dist/
```

**Build Output**:
- `dist/index.html` - Entry point
- `dist/assets/` - JS, CSS, images
- Optimized and minified files
- Tree-shaken code
- Code splitting applied

---

## Environment Variables

Create `.env` file in project root:

```env
# API Configuration (for future backend integration)
VITE_API_URL=https://api.fraudshield.com
VITE_API_KEY=your_api_key_here

# Application Settings
VITE_APP_NAME=FraudShield AI
VITE_MODEL_VERSION=2.3.1
VITE_ENV=production

# Analytics (optional)
VITE_GA_TRACKING_ID=UA-XXXXXXXXX-X
VITE_SENTRY_DSN=https://xxx@sentry.io/xxx

# Feature Flags
VITE_ENABLE_DEMO_DATA=true
VITE_ENABLE_EXPORT=true
```

**Important**: 
- Prefix all variables with `VITE_` for Vite to include them
- Never commit `.env` to version control
- Add `.env` to `.gitignore`

---

## Platform-Specific Deployments

### 1. Vercel (Recommended ⭐)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Excellent performance
- Free tier available

**Deployment Steps**:

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

**Or use GitHub Integration**:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click "Deploy"

**Environment Variables** (in Vercel Dashboard):
- Add all `VITE_*` variables
- Mark sensitive ones as "Secret"

**Custom Domain**:
```
1. Go to Project Settings → Domains
2. Add your domain (e.g., fraudshield.com)
3. Update DNS records as instructed
4. Automatic SSL certificate provisioned
```

---

### 2. Netlify

**Deployment Steps**:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Or use Git Integration**:

1. Connect GitHub repository
2. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Add environment variables in Netlify UI
4. Deploy

**netlify.toml** Configuration:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

---

### 3. AWS S3 + CloudFront

**Step 1: Build Application**
```bash
npm run build
```

**Step 2: Create S3 Bucket**
```bash
aws s3 mb s3://fraudshield-ai
aws s3 website s3://fraudshield-ai --index-document index.html
```

**Step 3: Upload Files**
```bash
aws s3 sync dist/ s3://fraudshield-ai --delete
```

**Step 4: Create CloudFront Distribution**

```bash
aws cloudfront create-distribution \
  --origin-domain-name fraudshield-ai.s3.amazonaws.com \
  --default-root-object index.html
```

**Step 5: Configure Bucket Policy**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::fraudshield-ai/*"
    }
  ]
}
```

---

### 4. Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

**railway.json**:
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm run preview",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

---

### 5. Render

1. Create new **Static Site**
2. Connect GitHub repository
3. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Add environment variables
5. Deploy

**render.yaml**:
```yaml
services:
  - type: web
    name: fraudshield-ai
    env: static
    buildCommand: npm install && npm run build
    staticPublishPath: dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

---

## Docker Deployment

### Dockerfile

```dockerfile
# Multi-stage build for optimization

# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Stage 2: Production
FROM nginx:alpine

# Copy built files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Docker Commands

```bash
# Build image
docker build -t fraudshield-ai:latest .

# Run container
docker run -d -p 80:80 --name fraudshield fraudshield-ai:latest

# View logs
docker logs fraudshield

# Stop container
docker stop fraudshield

# Remove container
docker rm fraudshield
```

### Docker Compose

**docker-compose.yml**:

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost/"]
      interval: 30s
      timeout: 3s
      retries: 3
```

**Commands**:
```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## Production Checklist

### Performance ✅

- [ ] Code minification enabled
- [ ] CSS optimization
- [ ] Image compression
- [ ] Lazy loading implemented
- [ ] Code splitting configured
- [ ] Gzip/Brotli compression enabled
- [ ] CDN configured
- [ ] Browser caching headers set

### Security ✅

- [ ] HTTPS enforced
- [ ] Security headers configured
- [ ] Environment variables secured
- [ ] No sensitive data in client code
- [ ] Content Security Policy (CSP) set
- [ ] CORS properly configured
- [ ] Input validation implemented
- [ ] XSS protection enabled

### SEO & Accessibility ✅

- [ ] Meta tags added
- [ ] Open Graph tags
- [ ] Favicon configured
- [ ] robots.txt created
- [ ] sitemap.xml generated
- [ ] ARIA labels for accessibility
- [ ] Semantic HTML used
- [ ] Alt text for images

### Monitoring ✅

- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics)
- [ ] Performance monitoring
- [ ] Uptime monitoring
- [ ] Log aggregation
- [ ] Alerts configured

---

## Security Headers

Add these headers for production:

```nginx
# nginx configuration
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;

# Content Security Policy
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;" always;

# HSTS
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

---

## Custom Domain Setup

### 1. Configure DNS

**A Record** (for root domain):
```
Type: A
Name: @
Value: [Your server IP]
TTL: 3600
```

**CNAME** (for www):
```
Type: CNAME
Name: www
Value: fraudshield.com
TTL: 3600
```

### 2. SSL Certificate

**Using Let's Encrypt** (Free):

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d fraudshield.com -d www.fraudshield.com

# Auto-renewal
sudo certbot renew --dry-run
```

**Using Cloudflare** (Recommended):
1. Add site to Cloudflare
2. Update nameservers
3. Enable "Full (strict)" SSL
4. Enable "Always Use HTTPS"

---

## Monitoring & Maintenance

### Error Tracking with Sentry

```bash
npm install @sentry/react @sentry/vite-plugin
```

**vite.config.ts**:
```typescript
import { sentryVitePlugin } from "@sentry/vite-plugin";

export default defineConfig({
  plugins: [
    sentryVitePlugin({
      org: "your-org",
      project: "fraudshield-ai"
    })
  ]
});
```

**src/main.tsx**:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_ENV,
  tracesSampleRate: 1.0
});
```

### Analytics Integration

**Google Analytics**:

```typescript
// src/utils/analytics.ts
export const initAnalytics = () => {
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${import.meta.env.VITE_GA_TRACKING_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', import.meta.env.VITE_GA_TRACKING_ID);
};
```

### Uptime Monitoring

**UptimeRobot** (Free):
1. Add new monitor
2. Monitor Type: HTTPS
3. URL: https://fraudshield.com
4. Monitoring Interval: 5 minutes
5. Alert Contacts: Email/SMS

---

## CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml**:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build application
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Rollback Strategy

### Quick Rollback (Vercel)

```bash
# List deployments
vercel ls

# Rollback to previous deployment
vercel rollback [deployment-url]
```

### Docker Rollback

```bash
# Tag previous version
docker tag fraudshield-ai:latest fraudshield-ai:v1.0.0

# Rollback
docker stop fraudshield
docker rm fraudshield
docker run -d -p 80:80 --name fraudshield fraudshield-ai:v1.0.0
```

---

## Performance Optimization

### Lighthouse Scores Target

- ✅ Performance: 95+
- ✅ Accessibility: 100
- ✅ Best Practices: 100
- ✅ SEO: 100

### Optimization Tips

1. **Enable Compression**:
   ```nginx
   gzip on;
   gzip_types text/plain text/css application/json application/javascript;
   ```

2. **Browser Caching**:
   ```nginx
   location /assets/ {
       expires 1y;
       add_header Cache-Control "public, immutable";
   }
   ```

3. **Preload Critical Resources**:
   ```html
   <link rel="preload" href="/assets/main.js" as="script">
   ```

4. **Use CDN**:
   - CloudFlare
   - AWS CloudFront
   - Fastly

---

## Troubleshooting

### Common Issues

**Issue**: Blank page after deployment
**Solution**: Check browser console, verify build output, check routing configuration

**Issue**: Environment variables not working
**Solution**: Ensure variables prefixed with `VITE_`, rebuild application

**Issue**: 404 on page refresh
**Solution**: Configure server for SPA routing (see nginx.conf)

**Issue**: Slow loading
**Solution**: Enable compression, use CDN, optimize images

---

## Support & Resources

- **Documentation**: [GitHub Wiki](https://github.com/yourusername/fraudshield-ai/wiki)
- **Issues**: [GitHub Issues](https://github.com/yourusername/fraudshield-ai/issues)
- **Community**: [Discord Server](https://discord.gg/fraudshield)
- **Email**: deploy@fraudshield-ai.com

---

## Conclusion

This deployment guide covers the most common deployment scenarios. Choose the platform that best fits your needs:

- **Vercel**: Best for quick deployment, great DX
- **Netlify**: Similar to Vercel, good free tier
- **AWS**: Enterprise-grade, full control
- **Docker**: Self-hosted, maximum flexibility

For production use, always follow the security checklist and implement proper monitoring.

**Happy Deploying! 🚀**
