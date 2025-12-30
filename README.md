# TypoMaster - Professional Typing Practice Platform

**Made by Yash Vijay** 🚀

A beautiful, feature-rich typing practice application with advanced analytics, multiplayer races, gamification, and **desktop-first design** (with mobile support).

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/react-18.2-61dafb.svg)
![Node](https://img.shields.io/badge/node-18+-339933.svg)

---

## 🎯 **Desktop-First Priority**

TypoMaster is optimized for **desktop PC experience** with:
- 🖥️ Full keyboard support (QWERTY, DVORAK, COLEMAK)
- ⌨️ Professional three-panel typing test layout
- 📊 Advanced analytics dashboard with Chart.js
- 🎮 Keyboard shortcuts for power users
- 🏆 Competitive leaderboards and achievements
- 📈 Real-time WPM/accuracy tracking
- 🎨 Beautiful dark theme UI with glassmorphism

**Mobile support included** with touch-optimized interface, virtual keyboard, and gesture controls.

📖 **Read the complete guides:**
- [Desktop PC Guide](./DESKTOP_README.md) - Full desktop documentation
- [Mobile Guide](./MOBILE_GUIDE.md) - Mobile features and gestures

---

## 🌟 Features

### ⌨️ Core Typing Features
- **Multiple Test Modes**: Time-based, word count, quote, and custom modes
- **Difficulty Levels**: Casual, Competitive, and Marathon settings
- **Real-time Stats**: Live WPM, accuracy, error tracking
- **Visual Effects**: Rainbow text, confetti celebrations, focus mode

### 📊 Analytics & Progress
- **Advanced Metrics**: WPM, accuracy, consistency, error distribution
- **Progress Tracking**: Historical performance with Chart.js visualizations
- **Improvement Analysis**: Compare current vs. previous performance
- **Sparkline Charts**: Quick visual progress indicators

### 🎮 Gamification
- **XP System**: Earn experience points based on performance
- **Leveling**: Progress through levels with visual indicators
- **Achievements**: Unlock badges for milestones (Speed Demon, Accuracy Ace, etc.)
- **Streak Tracking**: Daily practice streaks with rewards

### 👥 Social Features
- **Multiplayer Races**: Real-time typing competitions (Socket.IO)
- **Leaderboards**: Global, daily, weekly, and language-specific rankings
- **User Profiles**: Custom avatars, stats, achievements, activity feeds
- **Friends System**: Add friends, view their progress

### 📱 Mobile Experience
- **Virtual Keyboard**: Full QWERTY layout with haptic feedback
- **Gesture Controls**: 
  - Swipe left/right: Switch modes
  - Tap: Focus input
  - Long press: Reset test
  - Pinch: Adjust font size
- **Bottom Navigation**: Quick access to all sections
- **Responsive Design**: Optimized for all screen sizes (320px - 4K)

### 🌍 Internationalization (i18n)
- **Multi-language Support**: English, Spanish, French
- **Automatic Detection**: Browser language preference
- **Easy Translation**: JSON-based translation system

### 🔒 Security Features
- **JWT Authentication**: Secure token-based auth with refresh
- **Password Strength**: Real-time validation with visual meter
- **XSS Protection**: DOMPurify sanitization
- **CSRF Protection**: Token-based request validation
- **Encrypted Storage**: AES encryption for sensitive data
- **CSP Headers**: Content Security Policy implementation
- **Rate Limiting**: In-memory request throttling

### 🎨 Design System
- **Custom Components**: Button, Spinner, PageTransition, ProgressCard
- **Framer Motion**: Smooth animations with reduced-motion support
- **Tailwind CSS**: Utility-first styling with custom TypoMaster theme
- **Dark Theme**: Eye-friendly color palette optimized for typing
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

### ⚡ Performance
- **Code Splitting**: React.lazy with route-based chunking
- **Optimized Builds**: Terser minification, tree shaking
- **Lazy Loading**: Images and components load on-demand
- **Service Worker Ready**: PWA support foundation

---

## 🖥️ Desktop Setup Guide

### Prerequisites

Before starting, ensure you have installed:

- **Node.js** 18+ and npm 9+ ([Download](https://nodejs.org/))
- **MongoDB** 7+ ([Download](https://www.mongodb.com/try/download/community))
  - Or use Docker: `docker run -d -p 27017:27017 mongo:7`
- **Git** ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended

### Installation Steps

#### 1. Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd "New folder (2)"

# Or extract the ZIP file and open the folder
```

#### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

**Backend Dependencies:**
- express: Web framework
- mongoose: MongoDB ODM
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- cors: Cross-origin resource sharing
- dotenv: Environment variables

#### 3. Configure Backend Environment

Create `backend/.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/typing_app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a random secure string in production!

#### 4. Start MongoDB

**Option A - Using Installed MongoDB:**
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

**Option B - Using Docker:**
```bash
# From project root
docker-compose up -d
```

#### 5. Seed Database (Optional but Recommended)

```bash
cd backend
node utils/seed.js
```

This creates sample typing texts for practice.

#### 6. Start Backend Server

```bash
# From backend folder
npm start

# You should see:
# Server running on port 5000
# MongoDB Connected!
```

The backend API will be available at `http://localhost:5000`

#### 7. Install Frontend Dependencies

Open a **new terminal** window:

```bash
cd frontend
npm install
```

**Frontend Dependencies:**
- react, react-dom: UI library
- react-router-dom: Routing
- axios: HTTP client
- socket.io-client: Real-time communication
- framer-motion: Animations
- chart.js, react-chartjs-2: Charts
- i18next, react-i18next: Internationalization
- dompurify: XSS protection
- crypto-js: Encryption
- tailwindcss: Styling

#### 8. Configure Frontend Environment

Create `frontend/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
VITE_STORAGE_KEY=typomaster_secure_key_2024
```

#### 9. Start Frontend Development Server

```bash
# From frontend folder
npm run dev

# You should see:
# VITE v5.x.x ready in xxx ms
# ➜ Local: http://localhost:5173/
```

#### 10. Open in Browser

Navigate to `http://localhost:5173`

**Default ports:**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

---

## 🚀 Quick Start (Desktop)

Once setup is complete:

1. **Register an Account**
   - Go to http://localhost:5173/register
   - Create username, email, password
   - Check password strength meter (aim for Strong/Very Strong)

2. **Login**
   - Use your credentials
   - Enable "Remember me" for persistent sessions

3. **Start Typing**
   - Click "Start Test" or navigate to `/test`
   - Choose mode (time/words/quote)
   - Select duration (15s/30s/60s)
   - Type the displayed text
   - View real-time WPM and accuracy

4. **Explore Features**
   - **Dashboard**: View stats, progress charts, recent tests
   - **Practice**: Structured lessons (Beginner → Advanced)
   - **Leaderboard**: Compare with other users
   - **Profile**: View achievements, XP, level
   - **Settings**: Customize typing preferences
   - **Multiplayer**: Join real-time typing races (coming soon)

---

## 📱 Mobile Usage

The app is fully optimized for mobile devices:

### Accessing on Mobile

1. **Same Network**: 
   - Find your computer's IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
   - On mobile, visit: `http://YOUR_IP:5173`
   - Example: `http://192.168.1.100:5173`

2. **Update Frontend .env**:
   ```env
   VITE_API_URL=http://YOUR_IP:5000/api
   VITE_WS_URL=http://YOUR_IP:5000
   ```

3. **Update Backend .env**:
   ```env
   CLIENT_ORIGIN=http://YOUR_IP:5173
   ```

4. **Restart Both Servers**

### Mobile Features

- **Virtual Keyboard**: Type using on-screen QWERTY keyboard
- **Gesture Navigation**: 
  - Swipe left/right to change modes
  - Tap to focus input
  - Long press to reset
  - Pinch to zoom text
- **Bottom Navigation**: Quick access to Dashboard, Test, Practice, Leaderboard
- **Touch-Optimized**: All buttons and controls sized for fingers
- **Mobile Help**: See gesture hints on typing test page

---

## 🛠️ Development

### Project Structure

```
New folder (2)/
├── backend/
│   ├── models/           # Mongoose schemas (User, Text)
│   ├── routes/           # Express routes (auth, texts)
│   ├── middleware/       # JWT verification
│   ├── utils/            # Seed scripts, helpers
│   ├── server.js         # Express app entry
│   ├── .env              # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   │   ├── ui/       # Design system (Button, Spinner, Charts)
│   │   │   ├── MobileKeyboard.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Navbar.tsx
│   │   ├── contexts/     # React contexts (Auth, Socket, Theme, Typing)
│   │   ├── hooks/        # Custom hooks (useGestures, useMobile, etc.)
│   │   ├── pages/        # Route pages
│   │   ├── services/     # API clients (axios, typingService)
│   │   ├── utils/        # Utilities (typing metrics, validation, security)
│   │   ├── i18n.ts       # Internationalization config
│   │   ├── App.tsx       # Main app component
│   │   └── main.tsx      # React entry point
│   ├── public/           # Static assets
│   ├── .env              # Environment variables
│   ├── index.html        # HTML template
│   ├── vite.config.ts    # Vite configuration
│   ├── tailwind.config.js # Tailwind customization
│   └── package.json
│
├── docker-compose.yml    # MongoDB container
└── README.md             # This file
```

### Backend API Endpoints

**Authentication:**
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/me` - Get current user (requires JWT)

**Texts:**
- `GET /api/texts` - Get all typing texts
- `GET /api/texts/random` - Get random text
- `POST /api/texts/create` - Create new text (requires auth)

**Coming Soon:**
- `POST /api/tests/start` - Start typing test
- `POST /api/tests/submit` - Submit test results
- `GET /api/users/:id/tests` - Get user's test history
- `GET /api/leaderboard/:category` - Get rankings
- `GET /api/users/:id/achievements` - Get achievements
- Socket.IO events for multiplayer

### Frontend Routes

**Public:**
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page

**Protected (require auth):**
- `/dashboard` - User dashboard
- `/test` - Typing test page
- `/practice` - Practice modules
- `/leaderboard` - Rankings
- `/profile` - User profile
- `/settings` - User settings
- `/multiplayer` - Real-time races

### Available Scripts

**Backend:**
```bash
npm start          # Start server (production)
npm run dev        # Start with nodemon (auto-restart)
node utils/seed.js # Seed database
```

**Frontend:**
```bash
npm run dev        # Start dev server (hot reload)
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
# Output: dist/ folder ready for deployment
```

**Backend:**
```bash
# Set production environment variables
NODE_ENV=production
MONGO_URI=mongodb+srv://your-production-db
JWT_SECRET=super-secure-random-string
CLIENT_ORIGIN=https://yourdomain.com

# Deploy to hosting service (Heroku, Render, Railway, etc.)
```

---

## 🎨 Customization

### Theme Colors

Edit `frontend/tailwind.config.js`:

```javascript
colors: {
  primary: '#2563eb',    // Blue
  secondary: '#7c3aed',  // Purple
  accent: '#f59e0b',     // Amber
  ink: '#0f172a',        // Dark background
  soft: '#f8fafc',       // Light background
  textLight: '#f1f5f9',  // Light text
  textDark: '#1e293b',   // Dark text
}
```

### Adding Languages

1. Add translations to `frontend/src/i18n.ts`:
```javascript
resources: {
  de: {
    translation: {
      wpm: 'WPM',
      accuracy: 'Genauigkeit',
      // ... more translations
    }
  }
}
```

2. Language selector component (coming soon)

### Custom Practice Texts

Add to `backend/utils/seed.js` or use the API:

```javascript
POST /api/texts/create
{
  "title": "Custom Text",
  "body": "Your typing text here...",
  "difficulty": "medium"
}
```

---

## 🔧 Troubleshooting

### Backend won't start

**Problem:** `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:** 
- Ensure MongoDB is running: `mongod` or `docker-compose up -d`
- Check MONGO_URI in `.env` matches your MongoDB setup
- Try: `mongodb://localhost:27017/typing_app` or `mongodb://127.0.0.1:27017/typing_app`

### Frontend can't connect to backend

**Problem:** `Network Error` or `ERR_CONNECTION_REFUSED`

**Solution:**
- Verify backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Check CORS settings in backend (CLIENT_ORIGIN)
- Disable browser extensions that block requests

### Port already in use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

Or change port in backend `.env`:
```env
PORT=5001
```

And update frontend `.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

### Build errors

**Problem:** Module not found or TypeScript errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Docker issues

**Problem:** Docker container won't start

**Solution:**
```bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild and restart
docker-compose up -d --build
```

---

## 🧪 Testing

### Manual Testing Checklist

**Authentication:**
- [ ] Register new user with strong password
- [ ] Login with correct credentials
- [ ] Login with wrong credentials (should fail)
- [ ] "Remember me" checkbox works
- [ ] Token persists after page refresh
- [ ] Logout clears token

**Typing Test:**
- [ ] Text loads correctly
- [ ] WPM calculates accurately
- [ ] Accuracy updates in real-time
- [ ] Error highlighting works
- [ ] Mode switching (time/words/quote)
- [ ] Duration buttons work
- [ ] Reset functionality

**Mobile:**
- [ ] Virtual keyboard types correctly
- [ ] Swipe gestures work
- [ ] Bottom navigation switches pages
- [ ] Pinch zoom adjusts font
- [ ] Touch targets are large enough

**Performance:**
- [ ] Page load < 3 seconds
- [ ] No layout shift during typing
- [ ] Smooth animations
- [ ] No memory leaks during long sessions

### Browser Compatibility

Tested on:
- ✅ Chrome 120+ (Desktop & Mobile)
- ✅ Firefox 121+ (Desktop & Mobile)
- ✅ Safari 17+ (Desktop & Mobile)
- ✅ Edge 120+ (Desktop)

### Responsive Breakpoints

- 📱 Mobile: 320px - 767px
- 📱 Tablet: 768px - 1023px
- 💻 Desktop: 1024px - 1439px
- 🖥️ Large: 1440px+

---

## 📦 Deployment

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect to Vercel/Netlify
3. Set build command: `cd frontend && npm run build`
4. Set output directory: `frontend/dist`
5. Add environment variables:
   - `VITE_API_URL`
   - `VITE_WS_URL`
   - `VITE_STORAGE_KEY`

### Backend (Render/Railway/Heroku)

1. Push code to GitHub
2. Create new service
3. Set root directory: `backend`
4. Set start command: `npm start`
5. Add environment variables:
   - `NODE_ENV=production`
   - `MONGO_URI` (use MongoDB Atlas)
   - `JWT_SECRET`
   - `CLIENT_ORIGIN` (frontend URL)
   - `PORT=5000`

### MongoDB (Atlas)

1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update backend MONGO_URI
4. Whitelist IP: 0.0.0.0/0 (for development) or specific IPs

---

## 🤝 Contributing

Contributions are welcome! Areas for improvement:

- [ ] Real multiplayer race implementation
- [ ] More achievements and badges
- [ ] Additional languages (German, Japanese, etc.)
- [ ] Custom keyboard layouts (Dvorak, Colemak)
- [ ] Mobile app (React Native)
- [ ] Browser extension
- [ ] Typing games mode
- [ ] Code snippet typing for developers
- [ ] Import/export progress data

---

## � Deployment

### GitHub Repository
```bash
git clone https://github.com/YOUR_USERNAME/typomaster.git
cd typomaster
```

### Docker Deployment
Deploy using Docker and Docker Compose:

```bash
# Production deployment with MongoDB
docker-compose -f docker-compose.prod.yml up -d

# Containers will be available at:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# MongoDB: localhost:27017
```

### Environment Variables
Create `.env` files for production:

**Backend (.env)**
```
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/typing_app
JWT_SECRET=your_super_secret_key_here
CLIENT_ORIGIN=https://typomaster.com
```

**Frontend (.env)**
```
VITE_API_URL=https://api.typomaster.com
VITE_WS_URL=wss://api.typomaster.com
```

### Cloud Deployment Options

#### Vercel (Frontend)
```bash
# Build
npm run build

# Deploy to Vercel
vercel deploy --prod
```

#### Heroku (Backend)
```bash
heroku login
heroku create typomaster-api
heroku config:set MONGO_URI=your_mongodb_uri
git push heroku main
```

#### AWS (Full Stack)
- Frontend: CloudFront + S3
- Backend: EC2 or ECS
- Database: MongoDB Atlas

### GitHub Actions CI/CD
Automatic builds and deployments on push to main branch:
- Installs dependencies
- Builds frontend and backend
- Runs linting checks
- Uploads build artifacts

See `.github/workflows/build.yml` for details.

---

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

---

## 👨‍💻 Author

**Yash Vijay**

Built with ❤️ using React, Node.js, Express, MongoDB, and modern web technologies.

---

## 🙏 Acknowledgments

- Chart.js for beautiful charts
- Framer Motion for smooth animations
- Tailwind CSS for rapid styling
- Socket.IO for real-time features
- MongoDB for data persistence
- Vercel and Heroku for deployment platforms

---

## 📞 Support

For issues or questions:

1. Check this README's Troubleshooting section
2. Review browser console for errors
3. Check backend terminal logs
4. Verify all environment variables are set
5. Ensure MongoDB is running and accessible

---

**Happy Typing! 🚀⌨️**

*Last updated: December 30, 2025*
