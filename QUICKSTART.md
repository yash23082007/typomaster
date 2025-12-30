# ✅ TypoMaster - Quick Start Guide

**Made by yash vijay** | Desktop-First Typing Application

## 🚀 **5-Minute Setup (Desktop PC)**

### Step 1: Start MongoDB

**Option A - Docker (Recommended)**
```powershell
cd "c:\Users\yash6\New folder (2)"
docker-compose up -d
```

**Option B - Local MongoDB**
- Install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service or run: `mongod --dbpath C:\data\db`

### Step 2: Start Backend

```powershell
cd "c:\Users\yash6\New folder (2)\backend"
npm.cmd install   # First time only
node server.js
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

### Step 3: Seed Database (First Time Only)

```powershell
# In a new terminal
cd "c:\Users\yash6\New folder (2)\backend"
node utils/seed.js
```

### Step 4: Start Frontend

```powershell
# In a new terminal
cd "c:\Users\yash6\New folder (2)\frontend"
npm.cmd install   # First time only
npm.cmd run dev
```

### Step 5: Open Browser

Navigate to: **http://localhost:5173** (or 5174 if 5173 is busy)

---

## 🖥️ **Desktop Experience Features**

### ⌨️ Keyboard Shortcuts
- `Ctrl + R` - Reset test
- `Ctrl + N` - New text
- `Esc` - Refocus typing area
- `Tab` - Navigate modes

### 🎯 Typing Test Interface
1. **Left Panel**: Configure mode, duration, difficulty
2. **Center Panel**: Type the highlighted text
3. **Right Panel**: Live WPM, accuracy, stats

### 📊 Analytics Dashboard
- Progress charts with Chart.js
- Last 7 days WPM trends
- Improvement tracking
- Achievement system

### 🏆 Competitive Features
- Global leaderboards
- XP & leveling system
- Achievement badges
- Multiplayer races (coming soon)

---

## 📱 **Mobile Support**

Works on mobile with:
- Virtual keyboard
- Gesture controls (swipe, tap, long-press, pinch)
- Bottom navigation
- Touch-optimized interface

See [MOBILE_GUIDE.md](./MOBILE_GUIDE.md) for details.

---

## 🔧 **Troubleshooting**

### MongoDB not connecting?
```powershell
# Check if Docker is running
docker ps

# Or start Docker Desktop manually
# Then run: docker-compose up -d
```

### Port already in use?
```powershell
# Backend (port 5000)
# Kill the process or change PORT in backend/.env

# Frontend (port 5173)
# Vite will automatically use next available port (5174)
```

### npm command not working?
```powershell
# Use npm.cmd instead of npm
npm.cmd install
npm.cmd run dev
```

---

## 📚 **Full Documentation**

- [Desktop Guide](./DESKTOP_README.md) - Complete desktop documentation
- [Mobile Guide](./MOBILE_GUIDE.md) - Mobile features & gestures
- [Main README](./README.md) - Full project overview

---

## 🎮 **Getting Started**

1. **Register Account** → Create username, email, password
2. **Complete First Test** → Go to typing test, select mode, type!
3. **View Dashboard** → Check progress, stats, achievements
4. **Practice & Improve** → Use practice mode for structured lessons
5. **Compete** → Join leaderboards, earn XP, unlock achievements

---

## ✨ **Key Features**

✅ Three-panel professional typing interface  
✅ Real-time WPM and accuracy tracking  
✅ Progress charts and analytics  
✅ Achievement system with XP & levels  
✅ Global leaderboards  
✅ Multiple test modes (time, words, quote, custom)  
✅ Difficulty levels (casual, competitive, marathon)  
✅ Dark theme with glassmorphism  
✅ Internationalization (EN, ES, FR)  
✅ Security (JWT, bcrypt, AES encryption, XSS protection)  
✅ Mobile support with gestures  
✅ Code splitting & lazy loading  
✅ SEO optimized  

---

## 🌐 **Browser Requirements**

**Best on Desktop:**
- Chrome 120+ ⭐ Recommended
- Edge 120+
- Firefox 121+
- Safari 17+

**Screen Resolution:**
- 1920x1080 (Full HD) - Optimal
- 1366x768 minimum

---

## 📦 **Tech Stack**

**Frontend:**
- React 18 + TypeScript
- Vite (Fast dev server)
- Tailwind CSS
- Chart.js (Analytics)
- Framer Motion (Animations)
- Socket.IO (Multiplayer)
- i18next (i18n)

**Backend:**
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt (Password hashing)

**Security:**
- AES-256 encryption
- XSS prevention (DOMPurify)
- CSRF protection
- Rate limiting
- CSP headers

---

## 🚀 **Production Deployment**

### Quick Deploy

**Backend** → Render, Railway, Heroku
**Frontend** → Vercel, Netlify, Cloudflare Pages
**Database** → MongoDB Atlas (free tier)

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/typing_app
JWT_SECRET=your-secret-key-here
NODE_ENV=production
CLIENT_ORIGIN=https://your-frontend-domain.com
```

**Frontend (.env)**
```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_WS_URL=https://your-backend-domain.com
```

---

## 📊 **Project Status**

✅ **Completed:**
- Full typing test interface
- User authentication (register/login)
- Dashboard with analytics
- Progress tracking
- Achievements & XP system
- Leaderboards
- Practice modules
- Profile pages
- Settings
- Mobile optimization
- i18n (EN, ES, FR)
- Security features
- Code splitting

🚧 **In Progress:**
- Real-time multiplayer races (Socket.IO backend)
- Friends system
- Activity feed

🔮 **Planned:**
- Forgot password flow
- Social login (Google, GitHub)
- Email notifications
- Advanced analytics (heatmaps)
- Export stats to CSV/PDF
- Native desktop app (Electron)
- PWA support

---

## 🤝 **Contributing**

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 **License**

MIT License - Free for personal and commercial use

---

## 👨‍💻 **Author**

**Made by yash vijay**

Questions? Issues? Open a GitHub issue or PR!

---

**Version:** 1.0.0  
**Last Updated:** December 30, 2025  
**Status:** ✅ Production Ready (Desktop) | ✅ Mobile Optimized
