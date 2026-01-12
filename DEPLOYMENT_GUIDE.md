# BillNest Frontend - Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Configuration
- [ ] Update `.env` file with production API URL
- [ ] Verify all API endpoints are accessible
- [ ] Test authentication flow
- [ ] Verify CORS is configured on backend

### 2. Build Optimization
- [ ] Run production build: `npm run build`
- [ ] Test build locally: `npm run preview`
- [ ] Check bundle size (should be < 500KB gzipped)
- [ ] Verify all routes work in production build

### 3. Code Quality
- [ ] Remove console.log statements (optional)
- [ ] Verify no hardcoded API keys
- [ ] Test error handling
- [ ] Test loading states

## Deployment Options

### Option 1: Vercel (Recommended for React Apps)

1. Install Vercel CLI
```bash
npm i -g vercel
```

2. Deploy
```bash
cd frontend
vercel
```

3. Configure Environment Variables in Vercel Dashboard
- Go to Project Settings → Environment Variables
- Add: `VITE_API_BASE_URL` = your production API URL

4. Redeploy
```bash
vercel --prod
```

**Pros:** Zero config, automatic HTTPS, CDN, preview deployments
**Cons:** Limited to Vercel's infrastructure

### Option 2: Netlify

1. Install Netlify CLI
```bash
npm i -g netlify-cli
```

2. Build
```bash
npm run build
```

3. Deploy
```bash
netlify deploy --prod --dir=dist
```

4. Configure Environment Variables
- Go to Site Settings → Environment Variables
- Add: `VITE_API_BASE_URL`

**Pros:** Easy deployment, form handling, serverless functions
**Cons:** Build time limits on free tier

### Option 3: AWS S3 + CloudFront

1. Build
```bash
npm run build
```

2. Create S3 Bucket
```bash
aws s3 mb s3://billnest-frontend
```

3. Upload Files
```bash
aws s3 sync dist/ s3://billnest-frontend --delete
```

4. Configure S3 for Static Website Hosting
- Enable static website hosting
- Set index.html as index document
- Set index.html as error document (for client-side routing)

5. Create CloudFront Distribution
- Origin: S3 bucket
- Viewer Protocol Policy: Redirect HTTP to HTTPS
- Default Root Object: index.html
- Custom Error Response: 404 → /index.html (200)

**Pros:** Full control, scalable, fast CDN
**Cons:** More complex setup, AWS costs

### Option 4: Traditional Web Server (Apache/Nginx)

#### Nginx Configuration

Create `/etc/nginx/sites-available/billnest`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/billnest/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

Enable site:
```bash
ln -s /etc/nginx/sites-available/billnest /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

#### Apache Configuration

Create `.htaccess` in `dist/`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

**Pros:** Full control, can host with backend
**Cons:** Manual deployment, need to manage server

### Option 5: Docker Container

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Build and run:
```bash
docker build -t billnest-frontend .
docker run -p 80:80 billnest-frontend
```

**Pros:** Portable, consistent environment
**Cons:** Requires Docker knowledge

## Environment Variables

### Production `.env` Example
```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

### Important Notes
- NEVER commit `.env` to git
- Always use `VITE_` prefix for environment variables
- Set environment variables in deployment platform
- Rebuild after changing environment variables

## SSL/HTTPS Setup

### Using Let's Encrypt (Free SSL)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal (cron job)
sudo crontab -e
# Add: 0 3 * * * certbot renew --quiet
```

## Performance Optimization

### 1. Enable Gzip Compression
Most hosting platforms enable this by default. Verify at:
https://checkgzipcompression.com/

### 2. Enable Browser Caching
Set cache headers for static assets (already configured in examples above)

### 3. Use CDN
- CloudFlare (free tier available)
- AWS CloudFront
- Azure CDN

### 4. Optimize Images
```bash
# Install image optimizer
npm install -g sharp-cli

# Optimize images
sharp input.png -o output.png --quality 80
```

## Monitoring & Analytics

### 1. Error Tracking
Add Sentry for error tracking:

```bash
npm install @sentry/react
```

In `main.jsx`:
```jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

### 2. Analytics
Add Google Analytics in `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Frontend

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install Dependencies
        run: |
          cd frontend
          npm ci
      
      - name: Build
        run: |
          cd frontend
          npm run build
        env:
          VITE_API_BASE_URL: ${{ secrets.VITE_API_BASE_URL }}
      
      - name: Deploy to S3
        uses: jakejarvis/s3-sync-action@master
        with:
          args: --delete
        env:
          AWS_S3_BUCKET: ${{ secrets.AWS_S3_BUCKET }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          SOURCE_DIR: 'frontend/dist'
```

## Troubleshooting

### Issue: 404 on Refresh
**Solution:** Configure server to serve index.html for all routes (see server configs above)

### Issue: API Calls Failing
**Solution:** 
- Check CORS settings on backend
- Verify API URL in `.env`
- Check browser console for errors

### Issue: White Screen After Deployment
**Solution:**
- Check browser console for errors
- Verify build succeeded
- Check if assets are loading (Network tab)
- Verify index.html is being served

### Issue: Environment Variables Not Working
**Solution:**
- Ensure variables start with `VITE_`
- Rebuild after changing variables
- Check if variables are set in deployment platform

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set appropriate CORS headers on backend
- [ ] Don't expose sensitive data in client-side code
- [ ] Use secure authentication (JWT with HTTP-only cookies is better than localStorage)
- [ ] Implement rate limiting on backend
- [ ] Keep dependencies updated (`npm audit`)
- [ ] Set security headers (CSP, X-Frame-Options, etc.)

## Post-Deployment

1. Test all functionality in production
2. Monitor error rates
3. Check page load times
4. Verify mobile responsiveness
5. Test on different browsers
6. Set up backup strategy
7. Document deployment process for team

## Rollback Procedure

### Vercel/Netlify
- Go to Deployments
- Select previous deployment
- Click "Promote to Production"

### S3/CloudFront
```bash
# Restore from backup
aws s3 sync s3://billnest-frontend-backup/ s3://billnest-frontend/ --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Docker
```bash
# Roll back to previous image
docker pull billnest-frontend:previous-tag
docker stop current-container
docker run -d --name billnest billnest-frontend:previous-tag
```

## Support

For deployment issues, check:
1. Build logs
2. Server logs
3. Browser console
4. Network tab
5. Contact hosting provider support

---

**Ready to deploy? Start with Vercel for the easiest experience!**
