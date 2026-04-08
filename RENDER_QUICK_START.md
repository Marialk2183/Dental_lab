# Quick Start: Deploy Frontend to Render

## 🚀 Fast Deployment (5 minutes)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Add static server for Render"
git push origin main
```

### Step 2: Deploy on Render

1. **Go to [dashboard.render.com](https://dashboard.render.com)**
2. **Click "New +" → "Web Service"**
3. **Connect your GitHub repository**
4. **Select your `dental_final` repository**
5. **Configure:**
   - Name: `welldent-clinic-frontend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `node static-server.js`
   - Plan: `Free`

6. **Add Environment Variables:**
   - `NODE_ENV` = `production`

7. **Click "Create Web Service"**

### Step 3: Wait for Deployment

- Render will build and deploy automatically
- Check the "Logs" tab for progress
- Your app will be available at: `https://welldent-clinic-frontend.onrender.com`

## ✅ Your Frontend is Live!

- **URL**: `https://welldent-clinic-frontend.onrender.com`
- **Welcome Page**: Shows at root `/`

## 📝 Notes

- Free tier services spin down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds (cold start)
- This is frontend-only (no backend/database)

## 🔗 Available Routes

- `/` - Welcome page
- `/home` - Home page
- `/patients` - Patients
- `/register` - Registration
- `/materials` - Materials
- `/note` - Notes
- `/invoice` - Invoice
- `/card` - Cards
- `/challan` - Challans
- `/exp` - Expenses
- `/salary` - Salary

## 🆘 Troubleshooting

**App not starting?**
- Check logs in Render dashboard
- Verify `static-server.js` exists
- Check that `npm install` completed

**404 errors?**
- Verify HTML files are in `/html` directory
- Check file names match routes

**Need help?**
- See `RENDER_FRONTEND_DEPLOY.md` for detailed guide
- Check Render documentation: [render.com/docs](https://render.com/docs)

