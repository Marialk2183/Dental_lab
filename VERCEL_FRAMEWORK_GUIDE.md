# Vercel Framework Selection Guide

## 🎯 For This Project: Choose "Other" or "Static Site"

When deploying to Vercel, you'll be asked to select a framework. Here's what to choose:

### ✅ Correct Choice: **"Other"** or **"Static Site"**

**Why?**
- This is a **static HTML/CSS/JavaScript** site
- No build process needed (no React, Vue, Next.js, etc.)
- Files are served as-is from the `html/` and `assets/` directories
- Vercel will use the `vercel.json` configuration file

### ❌ Don't Choose:
- ❌ Next.js
- ❌ React
- ❌ Vue
- ❌ Angular
- ❌ Svelte
- ❌ Any framework that requires a build step

## 📋 Step-by-Step in Vercel Dashboard

If deploying via **Vercel Dashboard** (web interface):

1. **Go to** [vercel.com/new](https://vercel.com/new)
2. **Import your GitHub repository**
3. **Configure Project:**
   - **Framework Preset**: Select **"Other"** or **"Static Site"**
   - **Root Directory**: Leave as `./` (root)
   - **Build Command**: Leave empty (no build needed)
   - **Output Directory**: Leave empty (Vercel uses `vercel.json`)
   - **Install Command**: `npm install` (if you have dependencies)

4. **Click "Deploy"**

## 🖥️ Step-by-Step via CLI

When running `vercel` command:

```
? Set up and deploy "~/dental_final"? [Y/n] y
? Which scope do you want to deploy to? [Your Account]
? Link to existing project? [y/N] n
? What's your project's name? welldent-clinic-frontend
? In which directory is your code located? ./
? Want to override the settings? [y/N] n
```

**Note:** Vercel CLI will auto-detect from `vercel.json` that it's a static site, so it won't ask about framework.

## 🔍 How Vercel Detects Your Project

Vercel reads `vercel.json` which contains:
```json
{
  "builds": [
    {
      "src": "html/**/*.html",
      "use": "@vercel/static"
    },
    {
      "src": "assets/**/*",
      "use": "@vercel/static"
    }
  ]
}
```

The `@vercel/static` builder tells Vercel this is a static site.

## ✅ Verification

After deployment, check:
- ✅ Site loads at your Vercel URL
- ✅ Welcome page shows at root `/`
- ✅ CSS and images load correctly
- ✅ All routes work (`/home`, `/patients`, etc.)

## 🐛 If You Chose Wrong Framework

If you accidentally selected a framework:

1. **Go to Vercel Dashboard** → Your Project → Settings
2. **General** → **Framework Preset**
3. **Change to**: "Other" or "Static Site"
4. **Redeploy**

Or delete the project and redeploy with correct settings.

## 📚 Summary

| Question | Answer |
|----------|--------|
| Framework? | **Other** or **Static Site** |
| Build Command? | Leave empty |
| Output Directory? | Leave empty (uses vercel.json) |
| Install Command? | `npm install` (optional) |

## 🎉 That's It!

Once deployed, your static site will be live. No build process, no framework overhead - just fast static file serving!

