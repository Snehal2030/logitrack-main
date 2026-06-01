# 🚀 Deploy LogiTrack to Render — Step by Step

## Prerequisites
- A free account at https://render.com
- Your code pushed to a GitHub repository

---

## Step 1 — Push to GitHub
1. Create a new repo on GitHub
2. Push the entire `logitrack` folder to it

---

## Step 2 — Create PostgreSQL Database on Render
1. Go to Render Dashboard → **New → PostgreSQL**
2. Name it: `logitrack-db`
3. Plan: **Free**
4. Click **Create Database**
5. Copy the **Internal Database URL** from the database info page

---

## Step 3 — Deploy Backend (Spring Boot)
1. **New → Web Service** → Connect your GitHub repo
2. Settings:
   - **Root Directory:** `logitrack/backend`
   - **Build Command:** `mvn clean package -DskipTests`
   - **Start Command:** `java -jar target/logitrack-backend-1.0.0.jar`
3. Under **Environment Variables**, add:
   - Key: `DATABASE_URL`
   - Value: *(paste the Internal Database URL from Step 2)*
4. Click **Create Web Service**
5. Wait for deployment → note your backend URL (e.g. `https://logitrack-backend.onrender.com`)

---

## Step 4 — Load the Database Schema
After backend deploys, go to your Render PostgreSQL dashboard:
1. Click **Connect → PSQL Command** and run it in your terminal
2. Then paste the contents of `database/schema.sql` to seed the data

---

## Step 5 — Deploy Frontend (React)
1. **New → Static Site** → Connect your GitHub repo
2. Settings:
   - **Root Directory:** `logitrack/frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Under **Environment Variables**, add:
   - Key: `VITE_API_URL`
   - Value: `https://logitrack-backend.onrender.com/api`
     *(replace with your actual backend URL from Step 3)*
4. Click **Create Static Site**

---

## ✅ Done!
Your app will be live at the frontend URL Render gives you.

> ⚠️ Free tier backends on Render spin down after 15 mins of inactivity.
> First request after sleep may take ~30 seconds to wake up.
