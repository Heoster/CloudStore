# Deployment Guide

## 🚀 Deploying to Netlify

### Prerequisites
- GitHub account
- Netlify account (free tier works)
- Supabase project set up

### Step 1: Push to GitHub

1. Initialize git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/supabase-storage-app.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Netlify

#### Option A: Via Netlify UI (Recommended)

1. Go to [Netlify](https://app.netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to **GitHub** and authorize Netlify
4. Select your repository: `supabase-storage-app`
5. Netlify will auto-detect settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **"Show advanced"** and add environment variables:
   - `VITE_SUPABASE_URL` = `your_supabase_url`
   - `VITE_SUPABASE_ANON_KEY` = `your_supabase_anon_key`
7. Click **"Deploy site"**
8. Wait for deployment to complete (usually 2-3 minutes)
9. Your site will be live at `https://your-site-name.netlify.app`

#### Option B: Via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Initialize and deploy:
   ```bash
   netlify init
   netlify deploy --prod
   ```

4. Set environment variables:
   ```bash
   netlify env:set VITE_SUPABASE_URL "your_supabase_url"
   netlify env:set VITE_SUPABASE_ANON_KEY "your_supabase_anon_key"
   ```

5. Redeploy:
   ```bash
   netlify deploy --prod
   ```

### Step 3: Configure Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the instructions to configure DNS

## 🔧 Environment Variables on Netlify

After deployment, you can update environment variables:

1. Go to Site settings → Environment variables
2. Add or edit:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Trigger a new deployment

## 📝 Post-Deployment Checklist

- [ ] Verify site loads correctly
- [ ] Test user authentication (sign up/sign in)
- [ ] Test file upload functionality
- [ ] Test file download functionality
- [ ] Verify responsive design on mobile
- [ ] Check browser console for errors
- [ ] Verify environment variables are set correctly

## 🐛 Troubleshooting

### Build Fails
- Check Netlify build logs for errors
- Verify Node.js version (should be 18+)
- Ensure all dependencies are in `package.json`

### Environment Variables Not Working
- Make sure variables start with `VITE_` prefix
- Redeploy after adding/changing variables
- Check variable names match exactly (case-sensitive)

### 404 Errors on Routes
- Verify `netlify.toml` has redirects configured
- Check that `public/_redirects` file exists

### Styling Not Working
- Clear browser cache
- Check that Tailwind CSS is building correctly
- Verify PostCSS is configured

## 🔒 Security Notes

- Never commit `.env` file to git
- Use Netlify's environment variables for secrets
- The `VITE_SUPABASE_ANON_KEY` is safe to expose (it's public)
- Always use Row Level Security (RLS) in Supabase

## 📊 Monitoring

- Check Netlify Analytics for traffic
- Monitor Supabase dashboard for API usage
- Set up error tracking (optional)

---

For more help, check the [Netlify Docs](https://docs.netlify.com/) or [Supabase Docs](https://supabase.com/docs).
