# Deployment Guide for SQLVis

## 🚀 Option 1: Vercel (Recommended - Easiest)

**Best for:** Production deployment with zero configuration

### Steps:

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/SQLVis.git
   git push -u origin main
   ```

2. **Deploy:**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** Your site is live at `https://your-project.vercel.app`

**Features:**
- ✅ Automatic deployments on git push
- ✅ Custom domains
- ✅ Free SSL certificate
- ✅ Perfect Next.js optimization
- ✅ CDN included

---

## 🌐 Option 2: Netlify

**Best for:** Alternative to Vercel with similar features

### Steps:

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy:**
   ```bash
   npm run build
   netlify deploy --prod
   ```

3. **Or use Netlify UI:**
   - Visit [netlify.com](https://netlify.com)
   - Connect GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`
   - Deploy

---

## 📦 Option 3: GitHub Pages (Static Export)

**Best for:** Simple static hosting

### Steps:

1. **Update `next.config.js`:**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     basePath: '/SQLVis', // Replace with your repo name
     images: {
       unoptimized: true,
     },
   }
   
   module.exports = nextConfig
   ```

2. **Add deployment script to `package.json`:**
   ```json
   {
     "scripts": {
       "deploy": "next build && npx gh-pages -d out"
     }
   }
   ```

3. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Your site: `https://username.github.io/SQLVis`

---

## 🐳 Option 4: Docker

**Best for:** Self-hosting or custom infrastructure

### Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### Deploy:
```bash
docker build -t sqlvis .
docker run -p 3000:3000 sqlvis
```

---

## ☁️ Option 5: Other Platforms

### **Railway:**
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

### **Render:**
- Connect GitHub repository
- Build command: `npm install && npm run build`
- Start command: `npm start`

### **AWS Amplify:**
- Connect repository
- Auto-detects Next.js
- One-click deploy

### **DigitalOcean App Platform:**
- Connect GitHub
- Auto-detects Next.js
- Click Deploy

---

## 📝 Pre-Deployment Checklist

- [ ] Test locally: `npm run build && npm start`
- [ ] Remove console.logs in production code
- [ ] Check environment variables (if any)
- [ ] Test on different browsers
- [ ] Verify all CSV files are in `public/` folder
- [ ] Check that all example queries work
- [ ] Test JOIN operations with sample data

---

## 🔧 Build Commands Reference

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Export static site (for GitHub Pages)
npm run build && npm run export
```

---

## 🌍 Custom Domain Setup

### Vercel:
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

### GitHub Pages:
1. Add `CNAME` file in `public/` with your domain
2. Update DNS A records to GitHub IPs

---

## 📊 Performance Tips

1. **Enable compression** (handled by Vercel/Netlify)
2. **Use CDN** (automatic on Vercel/Netlify)
3. **Optimize images** (already configured)
4. **Enable caching** (automatic)

---

## 🆘 Troubleshooting

**Build fails:**
- Check Node version: `node -v` (should be 18+)
- Clear cache: `rm -rf .next node_modules && npm install`

**Routes not working:**
- Vercel/Netlify: Automatic
- Other platforms: Add `next.config.js` with `trailingSlash: true`

**Static export issues:**
- Some Next.js features don't work with static export
- Use Vercel/Netlify for full features

---

## 🎉 Recommended Deployment

**For this project, I recommend Vercel:**

1. It's made by the Next.js team
2. Zero configuration needed
3. Free for hobby projects
4. Best performance
5. Automatic HTTPS
6. Global CDN
7. Instant rollbacks

**Quick Deploy:**
```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel
```

Your project will be live in under 2 minutes! 🚀
