# Quick Start: Deploy to Vercel

## 🚀 Fast Deployment (5 minutes)

### Prerequisites
- GitHub account with your code pushed
- Vercel account (free at [vercel.com](https://vercel.com))

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy to Vercel
```bash
# From your project directory
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first time)
- Project name? **welldent-clinic** (or your choice)
- Directory? **./** (current directory)
- Override settings? **No**

### Step 4: Deploy to Production
```bash
vercel --prod
```

## 🌐 Your App is Live!

After deployment, you'll get a URL like:
- **Preview**: `https://welldent-clinic-xxx.vercel.app`
- **Production**: `https://welldent-clinic.vercel.app`

## ⚠️ Important: Database Setup

**SQLite won't work on Vercel!** You need a cloud database.

### Option 1: Vercel Postgres (Recommended)

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Storage" tab
   - Click "Create Database"
   - Select "Postgres"
   - Create database

2. **Get Connection String:**
   - Copy the connection string
   - Add as environment variable: `DATABASE_URL`

3. **Update database.js:**
   - Replace SQLite with Postgres client
   - See `VERCEL_DEPLOYMENT.md` for details

### Option 2: Supabase (Free Alternative)

1. **Create account** at [supabase.com](https://supabase.com)
2. **Create new project**
3. **Get connection string**
4. **Add to Vercel environment variables** as `DATABASE_URL`

## 🔧 Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

- `NODE_ENV` = `production`
- `DATABASE_URL` = (your database connection string)

## 📝 Update API Configuration

After deployment, your HTML files will automatically use the Vercel URL for API calls (thanks to `api-config.js`).

## ✅ Verify Deployment

1. Visit your Vercel URL
2. You should see the welcome page
3. Test API: `https://your-app.vercel.app/api/serial`

## 🐛 Troubleshooting

### Database Errors
- **Problem**: SQLite doesn't work on Vercel
- **Solution**: Use Vercel Postgres or Supabase

### Puppeteer Issues
- **Problem**: Large bundle size, cold starts
- **Solution**: Consider using `pdfkit` or client-side PDF generation

### Static Files Not Loading
- **Problem**: Assets not found
- **Solution**: Check `vercel.json` routes configuration

## 📚 Next Steps

1. **Set up database** (Vercel Postgres or Supabase)
2. **Update database.js** to use cloud database
3. **Test locally**: `vercel dev`
4. **Redeploy**: `vercel --prod`

## 🔗 Useful Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Test locally
vercel dev

# View logs
vercel logs
```

## 📖 Full Documentation

See `VERCEL_DEPLOYMENT.md` for detailed setup instructions.

