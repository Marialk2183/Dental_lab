# Frontend-Only Deployment to Vercel

This guide shows how to deploy just the frontend (HTML, CSS, images) to Vercel.

## 🚀 Quick Deploy

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first time)
- **What's your project's name?** `welldent-clinic-frontend` (or your choice)
- **In which directory is your code located?** `./` (press Enter for current directory)
- **Want to override the settings?** **No**

**Important:** When Vercel asks about framework, choose:
- **Other** or **Static Site** (since we're using plain HTML/CSS/JS)
- Vercel will auto-detect it's a static site from `vercel.json`

### Step 4: Deploy to Production
```bash
vercel --prod
```

## ✅ Your Frontend is Live!

After deployment, you'll get a URL like:
- **Preview**: `https://welldent-clinic-frontend-xxx.vercel.app`
- **Production**: `https://welldent-clinic-frontend.vercel.app`

## 📁 What Gets Deployed

- ✅ All HTML files from `/html` directory
- ✅ All CSS files from `/assets/css`
- ✅ All images from `/assets/images`
- ✅ Welcome page as the homepage
- ✅ All other pages accessible via routes

## 🔗 Available Routes

- `/` - Welcome page
- `/home` - Home page with navigation cards
- `/patients` - Patients management
- `/register` - Patient registration
- `/materials` - Materials management
- `/note` - Notes
- `/invoice` - Invoice management
- `/card` - Warranty cards
- `/challan` - Delivery challans
- `/exp` - Expenses
- `/salary` - Salary management

## ⚠️ Important Notes

### API Calls
Since this is frontend-only:
- API calls in your HTML files will try to connect to `http://localhost:3000` by default
- To use a remote API, update `html/api-config.js` or individual HTML files
- Set the API base URL to your backend server URL

### Database
- No database is deployed (frontend only)
- Forms will submit but won't save data without a backend
- You can connect to a separate API backend later

## 🔧 Update API Configuration

If you have a backend API, update `html/api-config.js`:

```javascript
// Change this line in api-config.js
return origin.includes('localhost') || origin.includes('127.0.0.1') 
    ? 'http://localhost:3000'
    : 'https://your-backend-api.vercel.app'; // Your backend URL
```

Or set it per environment:
```javascript
const API_BASE_URL = process.env.API_URL || 'https://your-backend-api.vercel.app';
```

## 🎨 Testing Locally

Test the static site locally:
```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000

# Then visit http://localhost:8000
```

## 📝 File Structure

```
/
├── html/           # All HTML files
│   ├── welcome.html
│   ├── home.html
│   └── ...
├── assets/         # CSS and images
│   ├── css/
│   └── images/
└── vercel.json     # Vercel configuration
```

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:
1. Push changes to your repository
2. Vercel detects the push
3. Automatically builds and deploys
4. Your site updates in seconds!

## 🐛 Troubleshooting

### Images not loading?
- Check that image paths in HTML use `/assets/images/...`
- Verify images are committed to Git
- Check browser console for 404 errors

### CSS not applying?
- Verify CSS file paths in HTML
- Check that CSS files are in `/assets/css/`
- Clear browser cache

### Routes not working?
- Check `vercel.json` routes configuration
- Ensure HTML files are in `/html/` directory
- Verify file names match routes

## 📚 Next Steps

1. **Deploy backend separately** (if needed)
2. **Update API URLs** in frontend
3. **Set up custom domain** (optional)
4. **Configure environment variables** (if using API)

## 🎉 You're Done!

Your frontend is now live on Vercel! Visit your deployment URL to see it in action.

