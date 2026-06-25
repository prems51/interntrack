# Deployment Strategy Guide — InternTrack 🚀

This document outlines the deployment strategy, production checklist, and hosting options for publishing the **InternTrack** dashboard to production.

---

## 📋 Production Readiness Checklist

Before pushing InternTrack to a live public server, complete the following validation checklist:

- [ ] **Verify Production Build**: Run `npm run build` locally to ensure zero TypeScript, Next.js page data collection, or bundler errors.
- [ ] **Environment Configurations**: Validate that all required production keys are declared.
- [ ] **SEO Best Practices**: Ensure the page titles and descriptions are customized.
- [ ] **Performance Optimizations**: Validate Next.js image loading and caching headers.
- [ ] **Data Safety**: Ensure state persists cleanly on client local storage and matches Next.js client-hydration requirements.

---

## ⚡ Hosting Option A: Vercel (Recommended & Zero Config)

Vercel is the creator of Next.js and provides the most optimal hosting environment for building, hosting, and optimizing static assets and serverless functions.

### Steps to Deploy
1. Push your local repository to a git hosting provider (e.g. GitHub).
2. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New** → **Project**.
3. Import your `intern-track` repository.
4. Vercel automatically detects Next.js configurations. Keep standard defaults:
   - **Framework Preset**: `Next.js`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Click **Deploy**.
6. Vercel will trigger automated git webhook triggers: every push to `main` deploys to production, while other branches generate staging preview URLs.

---

## 🐳 Hosting Option B: VPS Docker Deployment (Self-Hosted)

For multi-stage self-hosted private servers, containerizing the Next.js workspace is recommended.

### 1. Dockerfile
Create a `Dockerfile` at the root of the project:

```dockerfile
# Stage 1: Build dependency assets
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Stage 2: Compile application build
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Stage 3: Runner container
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Copy output files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

### 2. Booting Docker Container
Build and start the container using command line triggers:
```bash
# Build the production docker image
docker build -t interntrack:latest .

# Launch the container bound to port 80/443 or a proxy port
docker run -d -p 3000:3000 --name interntrack-instance interntrack:latest
```

---

## ⚙️ Hosting Option C: VPS PM2 Deployment (Self-Hosted Node Server)

If you are running the project directly on a Linux VPS (e.g., Ubuntu) using Nginx and a Node server daemon:

1. Clone the project onto the server.
2. Install dependencies:
   ```bash
   npm install --production=false
   ```
3. Generate the Next.js production build bundle:
   ```bash
   npm run build
   ```
4. Install and run the service via **PM2** (Process Manager 2):
   ```bash
   # Install PM2 globally if not already installed
   npm install -g pm2

   # Start the next instance bound to port 3000
   pm2 start npm --name "interntrack" -- start -- -p 3000

   # Set PM2 to start on boot
   pm2 startup
   pm2 save
   ```
5. Configure **Nginx** as a reverse proxy in `/etc/nginx/sites-available/default`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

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
6. Reload Nginx to apply changes:
   ```bash
   sudo systemctl restart nginx
   ```
