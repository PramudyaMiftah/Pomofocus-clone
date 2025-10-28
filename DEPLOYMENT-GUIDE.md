# 🚀 GitHub Pages Deployment Guide

## Prerequisites

- GitHub account
- Git installed on your computer
- Your pomofocus app (✅ already configured for static export)

---

## 📝 Step-by-Step Deployment

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon → **"New repository"**
3. Name it: `pomofocus` (or any name you like)
4. Choose **Public** or **Private**
5. **Don't** initialize with README (we already have files)
6. Click **"Create repository"**

### Step 2: Initialize Git (if not already done)

Open your terminal in the project folder:

```bash
cd "d:\Kerja\Astra\.Semester 3\Hasil Tugas\Pemograman Berbasis Platform\pomofocus"

git init
git add .
git commit -m "Initial commit: Pomofocus timer app"
```

### Step 3: Connect to GitHub

Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your actual values:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your GitHub repository
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under **Source**, select:
   - Source: **GitHub Actions**
5. Click **Save**

### Step 5: Update Next.js Config (Important!)

Edit `next.config.js` and uncomment these lines (replace with your repo name):

```javascript
basePath: '/your-repo-name',
assetPrefix: '/your-repo-name/',
```

**Example:** If your repo is `https://github.com/john/pomofocus`, use:

```javascript
basePath: '/pomofocus',
assetPrefix: '/pomofocus/',
```

**Note:** If your repo name is your username (e.g., `john.github.io`), **skip this step** - leave those lines commented out.

### Step 6: Commit and Push

```bash
git add next.config.js
git commit -m "Configure base path for GitHub Pages"
git push
```

### Step 7: Wait for Deployment

1. Go to your repository on GitHub
2. Click the **Actions** tab
3. Watch the deployment workflow run (takes 1-2 minutes)
4. Once complete (green checkmark ✅), your site is live!

### Step 8: Access Your Site

Your app will be available at:

- **If repo is `username.github.io`:**
  - `https://username.github.io/`

- **If repo has any other name:**
  - `https://username.github.io/repo-name/`

---

## 🎯 Quick Commands Summary

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main

# After enabling GitHub Pages and updating config
git add next.config.js
git commit -m "Configure base path"
git push
```

---

## 🔄 Making Updates After Deployment

Every time you make changes:

```bash
git add .
git commit -m "Your commit message"
git push
```

GitHub Actions will automatically rebuild and deploy your site!

---

## ⚙️ What Was Configured

### ✅ Files Added/Modified

1. **next.config.js** - Added static export configuration
2. **.github/workflows/deploy.yml** - Automated deployment workflow
3. **.nojekyll** - Tells GitHub Pages to serve all files
4. **public/.nojekyll** - Ensures static files are served

### ✅ Configuration Details

```javascript
// next.config.js
output: 'export',           // Enable static export
images: { unoptimized: true },  // Disable image optimization for static
basePath: '/repo-name',     // URL prefix (if needed)
assetPrefix: '/repo-name/', // Asset URL prefix (if needed)
```

---

## 🐛 Troubleshooting

### Issue: 404 Error After Deployment

**Solution:** Check if you set the `basePath` correctly in `next.config.js`

### Issue: Styles/Assets Not Loading

**Cause:** Missing or incorrect `assetPrefix`

**Solution:** Make sure both `basePath` and `assetPrefix` match your repo name

### Issue: GitHub Actions Failing

**Possible Causes:**
1. GitHub Pages not enabled in repository settings
2. Check Actions tab for error logs
3. Ensure Node.js version is compatible (we use Node 18)

### Issue: Page is Blank

**Solution:** 
1. Check browser console for errors
2. Verify the basePath is correct
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Issue: Timer Not Working

**Cause:** Usually JavaScript blocked or error occurred

**Solution:**
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Verify all files deployed correctly

---

## 📊 Build Output

After running `npm run build`, Next.js creates:

- **`out/` folder** - Contains all static files
- This folder is what gets deployed to GitHub Pages
- **Do not commit** the `out/` folder (already in .gitignore)

---

## 🎨 Custom Domain (Optional)

Want to use your own domain?

1. Add a `CNAME` file to the `public/` folder:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain provider:
   - Add A records pointing to GitHub Pages IPs
   - Or add CNAME record pointing to `username.github.io`

3. In GitHub repo settings → Pages → Custom domain:
   - Enter your domain
   - Enable HTTPS

---

## 🔒 HTTPS

GitHub Pages automatically provides HTTPS for your site. No configuration needed!

---

## 📱 Testing Locally Before Deploy

Test the production build locally:

```bash
# Build the static site
npm run build

# The 'out' folder now contains your static site
# You can test it with any static server, e.g.:
npx serve out
```

---

## ✨ Deployment Checklist

Before pushing to GitHub:

- [ ] Repository created on GitHub
- [ ] Git initialized locally
- [ ] `next.config.js` updated with correct `basePath` (if needed)
- [ ] All changes committed
- [ ] Remote added and pushed
- [ ] GitHub Pages enabled in repo settings (Source: GitHub Actions)
- [ ] Workflow completed successfully
- [ ] Site accessible at the GitHub Pages URL

---

## 🎉 Success!

Once deployed, your Pomofocus timer will be:

✅ **Live on the internet**  
✅ **Accessible from any device**  
✅ **Free hosting forever**  
✅ **Automatic updates** when you push changes  
✅ **HTTPS enabled**  

---

## 📚 Additional Resources

- [Next.js Static Exports Documentation](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

---

**Your Pomofocus app is ready to share with the world! 🌍🍅**
