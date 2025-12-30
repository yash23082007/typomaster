# MongoDB Installation & Setup Guide

## Step 1: Install MongoDB

### If you just downloaded the installer (.msi file):

1. **Locate the installer** in your Downloads folder
2. **Double-click the .msi file** to run it
3. **Installation wizard:**
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - ✅ Check "Install MongoDB Compass" (GUI tool - optional but helpful)
   - Click "Next" and "Install"
4. **Wait for installation** to complete (may take 2-3 minutes)

### If you haven't downloaded it yet:

**Download link:** https://www.mongodb.com/try/download/community

- Select: **Windows x64**
- Version: **7.0 (current)**
- Package: **MSI**

## Step 2: Verify Installation

After installation, open **NEW** PowerShell window and run:

```powershell
mongod --version
```

You should see MongoDB version info like:
```
db version v7.0.x
```

## Step 3: Check MongoDB Service

```powershell
Get-Service MongoDB
```

Expected output:
```
Status   Name               DisplayName
------   ----               -----------
Running  MongoDB            MongoDB
```

If status is "Stopped", start it:
```powershell
net start MongoDB
```

## Step 4: Start TypoMaster Backend

```powershell
cd "c:\Users\yash6\New folder (2)\backend"
node server.js
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

## Step 5: Seed Database with Sample Data

In a **new terminal**:
```powershell
cd "c:\Users\yash6\New folder (2)\backend"
node utils/seed.js
```

Output:
```
MongoDB Connected
Database seeded: 5 texts created
```

## Step 6: Start Frontend

In another **new terminal**:
```powershell
cd "c:\Users\yash6\New folder (2)\frontend"
npm.cmd run dev
```

Then open: **http://localhost:5173** or **http://localhost:5174**

---

## Alternative: Use Docker (No Installation Needed)

If you have Docker Desktop installed:

```powershell
cd "c:\Users\yash6\New folder (2)"
docker-compose up -d
```

This starts MongoDB in a container - no installation needed!

---

## Troubleshooting

### MongoDB service won't start?

Create data directory manually:
```powershell
New-Item -ItemType Directory -Force -Path C:\data\db
```

Then restart service:
```powershell
net stop MongoDB
net start MongoDB
```

### Still can't find mongod command?

Add to PATH manually:
1. Search Windows for "Environment Variables"
2. Click "Environment Variables"
3. Under "System variables", find "Path"
4. Click "Edit"
5. Click "New"
6. Add: `C:\Program Files\MongoDB\Server\7.0\bin`
7. Click OK
8. **Restart PowerShell**

### Connection refused error?

Make sure MongoDB service is running:
```powershell
Get-Service MongoDB
# If stopped, run:
net start MongoDB
```

---

## Quick Test

Once MongoDB is running, test the connection:

```powershell
# Test with mongosh (MongoDB Shell)
mongosh

# You should see:
# Current Mongosh Log ID: ...
# Connecting to: mongodb://127.0.0.1:27017
# Using MongoDB: 7.0.x

# Type: exit
exit
```

---

**Need help?** Check if MongoDB is running:
```powershell
Get-Service MongoDB
Get-Process mongod
```

**Backend still can't connect?** Check `backend/.env` file:
```env
MONGO_URI=mongodb://127.0.0.1:27017/typing_app
```

---

After setup is complete, you can use TypoMaster at **http://localhost:5173**! 🚀
