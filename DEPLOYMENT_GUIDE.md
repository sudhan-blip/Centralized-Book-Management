# 🚀 CLMS Deployment Guide (Free Tier)

This guide walks you through deploying the **College Library Management System** to production using **free-tier services**.

## Architecture

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│   Netlify    │ ───→ │    Render    │ ───→ │  Clever Cloud │
│  (Frontend)  │ API  │  (Backend)   │      │   (MySQL DB) │
│  React App   │      │  Node/Express│      │  Cloud MySQL │
└──────────────┘      └──────────────┘      └──────────────┘
```

---

## Step 1: Create a Free MySQL Database

You have several free options. Pick **one**:

### Option A: Clever Cloud (Recommended - easiest)
1. Go to https://www.clever-cloud.com and sign up (free)
2. Click **Create** → Add-on → **MySQL** (free plan: 5MB)
3. Once created, click on the MySQL add-on
4. Go to **Environment Variables** tab
5. You'll see these values (note them down):
   - `MYSQL_ADDON_HOST` → This is your `DB_HOST`
   - `MYSQL_ADDON_PORT` → This is your `DB_PORT` (usually 3306)
   - `MYSQL_ADDON_DB` → This is your `DB_NAME`
   - `MYSQL_ADDON_USER` → This is your `DB_USER`
   - `MYSQL_ADDON_PASSWORD` → This is your `DB_PASSWORD`

### Option B: Aiven (more storage - 1GB free)
1. Go to https://aiven.io and sign up (free)
2. Create a **MySQL** service (free plan: 1GB storage)
3. Wait for it to start (2-3 minutes)
4. Click on the service and go to **Connection Info**
5. Note down the **Host**, **Port**, **User**, **Password**, and **Default Database**

---

## Step 2: Push Code to GitHub

1. Create a GitHub account if you don't have one: https://github.com
2. Create a new **private** repository (e.g., `clms`)
3. In your project folder, run:
```bash
git init
git add .
git commit -m "Initial commit with production deployment config"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/clms.git
git push -u origin main
```

---

## Step 3: Deploy Backend to Render

1. Go to https://render.com and sign up (connect with GitHub)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure the service:

| Setting | Value |
|---------|-------|
| **Name** | `clms-backend` |
| **Root Directory** | `backend` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |
| **Plan** | **Free** |

5. Click **Advanced** and add these **Environment Variables**:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `DB_HOST` | *(your MySQL host from Step 1)* |
| `DB_PORT` | `3306` |
| `DB_NAME` | *(your MySQL database name)* |
| `DB_USER` | *(your MySQL username)* |
| `DB_PASSWORD` | *(your MySQL password)* |
| `JWT_SECRET` | *(generate a random strong string - use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)* |
| `JWT_EXPIRE` | `7d` |
| `CORS_ORIGIN` | *(your Netlify URL after Step 4, e.g. `https://clms.netlify.app`)* |

6. Click **Create Web Service**
7. Wait 2-5 minutes for deployment. Once done, you'll get a URL like:
   `https://clms-backend.onrender.com`

### ⚠️ Important for Free Tier Render
The free tier **spins down after 15 minutes of inactivity**. The first request after idle time may take 30-60 seconds to respond. You can use a free uptime monitor (like https://uptimerobot.com) to ping your backend every 14 minutes to keep it awake.

---

## Step 4: Deploy Frontend to Netlify

1. Go to https://netlify.com and sign up (connect with GitHub)
2. Click **Add new site** → **Import an existing project**
3. Connect your GitHub repository
4. Configure the build:

| Setting | Value |
|---------|-------|
| **Base directory** | `frontend` |
| **Build command** | `npm run build` |
| **Publish directory** | `frontend/build` |

5. Click **Show advanced** → **New variable** and add:

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://YOUR-BACKEND.onrender.com/api` *(replace with your actual Render URL)* |

6. Click **Deploy site**
7. Wait 2-3 minutes. You'll get a URL like: `https://YOUR-SITE.netlify.app`

8. **Update CORS**: Go back to Render dashboard, update the `CORS_ORIGIN` environment variable to your Netlify URL (e.g., `https://YOUR-SITE.netlify.app`), then **Manual Deploy** → **Deploy latest commit** on Render.

---

## Step 5: Create Database Tables

Since your backend uses Sequelize ORM, it will **automatically create the tables** when it starts up for the first time (via `sequelize.sync()`). The seed script will also populate the initial data (colleges, departments, books, etc.).

When your Render backend deploys:
1. It connects to your cloud MySQL using the env vars
2. It creates all tables automatically
3. It seeds sample data (colleges, books, FAQs, admin user)
4. The API is ready to use

**Important**: The first deployment may show a brief error in the logs while syncing. Wait 2-3 minutes and refresh. If there's an issue, check the **Logs** tab in Render dashboard.

---

## 🔐 Environment Variables Summary

Set these on the **Render dashboard** (for the backend):

| Variable | Description | Required |
|----------|-------------|----------|
| `DB_HOST` | MySQL cloud hostname | ✅ |
| `DB_PORT` | MySQL port (3306) | ✅ |
| `DB_NAME` | Database name | ✅ |
| `DB_USER` | Database username | ✅ |
| `DB_PASSWORD` | Database password | ✅ |
| `JWT_SECRET` | Random 64-char hex string for auth tokens | ✅ |
| `JWT_EXPIRE` | Token expiry (default: 7d) | ✅ |
| `CORS_ORIGIN` | Frontend URL (e.g. `https://clms.netlify.app`) | ✅ |
| `NODE_ENV` | Set to `production` | ✅ |
| `PORT` | Backend port (Render sets this automatically) | ❌ |

Set these on the **Netlify dashboard** (for the frontend):

| Variable | Description | Required |
|----------|-------------|----------|
| `REACT_APP_API_URL` | Your Render backend URL + `/api` | ✅ |

---

## 🛠️ Verifying the Deployment

Once both are deployed:

1. Visit your Netlify frontend URL
2. You should see the CLMS homepage
3. Try logging in at `/admin/login` with:
   - **Email:** `admin@clms.edu`
   - **Password:** `admin123`
4. Test searching for books
5. Test the health endpoint: `https://YOUR-BACKEND.onrender.com/api/health`

---

## 📝 Files Modified/Created

| File | Purpose |
|------|---------|
| `backend/config/database.js` | **Modified** - Auto-detects MySQL (production) vs SQLite (local) |
| `backend/package.json` | **Modified** - Added `mysql2` dependency |
| `backend/server.js` | **Modified** - Configured CORS for production |
| `backend/.env.production` | **Created** - Template for production env vars |
| `frontend/.env.production` | **Created** - Template for frontend production build |
| `Procfile` | **Created** - Render start command |
| `render.yaml` | **Created** - Render deployment config (optional) |
| `DEPLOYMENT_GUIDE.md` | **Created** - This guide |

---

## ❓ FAQ

**Q: Does my local SQLite data get used in production?**
No. The app checks for `DB_HOST` environment variable. If set → uses MySQL. If not → uses SQLite locally. They are completely separate.

**Q: Will my local development still work the same?**
Yes! Your local `backend/.env` does NOT have `DB_HOST` set, so it will continue using SQLite as before.

**Q: Can I migrate my local SQLite data to the cloud MySQL?**
If you added books locally that you want in production, you'll need to re-add them through the admin panel after deployment, or use a SQLite-to-MySQL migration tool.

**Q: The Render free tier sleeps - what does that mean?**
After 15 minutes of no requests, your backend goes to sleep. The first user visiting after that will wait ~30 seconds for it to wake up. This is fine for internal/college use. For production always-on, you'd need the paid Render plan ($7/month).

**Q: How do I see my database credentials on Clever Cloud?**
Dashboard → click your MySQL add-on → "Environment Variables" tab. The variables are prefixed with `MYSQL_ADDON_*`.