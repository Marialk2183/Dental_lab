# Render Deployment Guide for Welldent Clinic

This guide will help you deploy the Welldent Clinic application on Render.

## 📋 Prerequisites

1. A GitHub account with your code pushed to a repository
2. A Render account (sign up at [render.com](https://render.com))

## 🚀 Deployment Steps

### Option 1: Using Render Dashboard (Recommended)

1. **Login to Render**
   - Go to [dashboard.render.com](https://dashboard.render.com)
   - Sign in or create an account

2. **Create a New Web Service**
   - Click "New +" button
   - Select "Web Service"
   - Connect your GitHub repository
   - Select the `dental_final` repository

3. **Configure the Service**
   - **Name**: `welldent-clinic` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free (or choose a paid plan for better performance)

4. **Environment Variables**
   - Click on "Environment" tab
   - Add the following:
     - `NODE_ENV` = `production`
     - `PORT` = `10000` (Render will override this, but set it as default)

5. **Add Persistent Disk (for SQLite database)**
   - Go to "Disks" tab
   - Click "Link Disk"
   - **Name**: `dental-db`
   - **Mount Path**: `/opt/render/project/src`
   - **Size**: 1 GB (minimum)

6. **Deploy**
   - Click "Create Web Service"
   - Render will automatically build and deploy your application

### Option 2: Using Render Blueprint (render.yaml)

1. **Push render.yaml to your repository** (already created)

2. **In Render Dashboard**
   - Click "New +" → "Blueprint"
   - Connect your GitHub repository
   - Render will automatically detect `render.yaml`
   - Review and apply the configuration

## ⚙️ Configuration Details

### Port Configuration
The server is configured to use the `PORT` environment variable provided by Render. If not set, it defaults to 3000.

### Database Configuration
- SQLite database is stored on a persistent disk
- Database file: `dental.db`
- Location: Mounted disk path or project root

### Static Files
- HTML files are served from `/html` directory
- Assets (CSS, images) are served from `/assets` directory
- Welcome page is served at root `/`
- Home page is available at `/home`

## 🔧 Post-Deployment Configuration

### Update API Endpoints in Frontend

After deployment, you'll need to update the API configuration in your HTML files to point to your Render URL.

1. **Get your Render URL**
   - It will be something like: `https://welldent-clinic.onrender.com`

2. **Update `html/api-config.js`** (if it exists) or update individual HTML files:
   ```javascript
   const API_BASE_URL = 'https://welldent-clinic.onrender.com';
   ```

### CORS Configuration
CORS is already enabled in `server.js` to allow cross-origin requests.

## 📝 API Endpoints

Your deployed API will be available at:
- Base URL: `https://your-app-name.onrender.com`
- API routes:
  - `/api/serial` - Get serial number
  - `/api/invoices` - Invoice management
  - `/api/dental-records` - Dental records
  - `/api/materials` - Materials management
  - `/api/cards` - Warranty cards
  - `/api/challans` - Delivery challans
  - `/api/expenses` - Expenses
  - `/api/notes` - Notes
  - `/api/registrations` - Patient registrations
  - `/api/salaries` - Salary management
  - `/api/generate-pdf` - PDF generation

## 🐛 Troubleshooting

### Issue: Database not persisting
**Solution**: Ensure you've added a persistent disk and the mount path is correct.

### Issue: Puppeteer not working
**Solution**: Render's free tier may have limitations with Puppeteer. Consider:
- Using `pdfkit` instead (already included)
- Upgrading to a paid plan
- Using a headless browser service

### Issue: Application not starting
**Solution**: 
- Check build logs in Render dashboard
- Verify `package.json` has all dependencies
- Ensure `server.js` is the correct entry point

### Issue: Static files not loading
**Solution**: 
- Verify file paths in `server.js`
- Check that files are committed to Git
- Ensure correct static file serving configuration

## 🔄 Auto-Deploy

Render automatically deploys when you push to your main branch. To disable:
- Go to your service settings
- Disable "Auto-Deploy"

## 📊 Monitoring

- View logs in the Render dashboard
- Check service health and metrics
- Monitor disk usage for database

## 💰 Free Tier Limitations

- Services spin down after 15 minutes of inactivity
- First request after spin-down may be slow (cold start)
- Limited resources (512MB RAM, 0.1 CPU)

## 🚀 Upgrading

For production use, consider upgrading to:
- **Starter Plan**: $7/month - Always on, better performance
- **Standard Plan**: $25/month - More resources, better for production

## 📞 Support

- [Render Documentation](https://render.com/docs)
- [Render Community](https://community.render.com)
- Check application logs in Render dashboard

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Render account created
- [ ] Web service created
- [ ] Environment variables set
- [ ] Persistent disk added
- [ ] Build successful
- [ ] Application accessible
- [ ] API endpoints tested
- [ ] Frontend API URLs updated

