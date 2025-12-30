# 🖥️ TypoMaster Desktop Experience

Complete desktop PC optimization guide for TypoMaster typing application.

## Overview

TypoMaster is designed with **desktop-first priority**, providing the optimal typing experience on PC with full keyboard support, advanced analytics, and professional-grade features.

## 🎯 Desktop Features

### ⌨️ Full Keyboard Support

#### Native Keyboard Input
- Direct keyboard capture for authentic typing experience
- Real-time character-by-character validation
- Support for all standard layouts: QWERTY, DVORAK, COLEMAK
- Caps Lock detection and handling
- Special character support

#### Keyboard Shortcuts
- `Ctrl/Cmd + R`: Reset current test
- `Ctrl/Cmd + N`: New text/prompt
- `Esc`: Refocus typing area
- `Tab`: Navigate between modes (when not typing)
- `Enter`: Start test (on config page)

### 📊 Advanced Analytics Dashboard

#### Real-Time Metrics
- **WPM (Words Per Minute)**: Live calculation with smooth updates
- **Raw WPM**: Includes uncorrected errors
- **Accuracy**: Percentage of correct characters
- **Consistency**: Standard deviation of typing speed
- **Error Rate**: Errors per 100 characters
- **Estimated Completion**: Time remaining based on current pace

#### Progress Charts (Chart.js)
- Last 7 days WPM trend with gradient fill
- Interactive tooltips with detailed stats
- Responsive canvas rendering
- Export to PNG functionality

#### Progress Cards
- Current vs previous session comparison
- Delta badges (green ↑ positive, red ↓ negative)
- Mini sparkline visualizations
- Week-over-week improvement tracking

### 🎮 Typing Test Modes

#### Three-Panel Professional Layout

**Left Panel - Configuration**
- Mode selection: Time / Words / Quote / Custom
- Duration options: 15s / 30s / 60s / 120s
- Difficulty levels: Casual / Competitive / Marathon
- Visual effects: Rainbow / Confetti / Focus mode

**Center Panel - Typing Area**
- Highlighted text with color-coded feedback:
  - Green: Correct characters
  - Red: Incorrect characters
  - Yellow/Accent: Current character
- Progress bar showing completion percentage
- Reset and Refocus buttons
- Large, readable fonts (18px default, adjustable)

**Right Panel - Live Stats**
- Real-time WPM counter
- Accuracy percentage
- Error count
- Raw keystroke count
- Session notes (avg pace, weak keys)
- Estimated completion time

### 🏆 Competitive Features

#### Leaderboards
- Global rankings (all-time)
- Daily/Weekly/Monthly categories
- Friends-only leaderboard
- Language-specific rankings
- Filterable by test type (time/words/quote)
- Rank badges and position indicators

#### Achievements System
- **First Test**: Complete your first typing test
- **Speed Demon**: 100+ WPM on any test
- **Accuracy Ace**: 99%+ accuracy on 60s test
- **Streak Master**: 30-day practice streak
- **Race Winner**: Win 10 multiplayer races
- Progress tracking for each achievement
- XP rewards and level progression

#### XP & Leveling
- Base XP per test completion
- Speed bonuses (WPM thresholds)
- Accuracy bonuses (95%+, 98%+, 99%+)
- Streak multipliers
- Level calculation with square root scaling
- Progress bar to next level

### 🎨 Beautiful Dark Theme UI

#### Color Palette
- **Primary**: Blue (#2563eb) - Action buttons, accents
- **Secondary**: Purple (#7c3aed) - Highlights, links
- **Accent**: Orange (#f59e0b) - Warnings, special actions
- **Ink**: Dark (#0f172a) - Backgrounds, cards
- **Text Light**: White/Off-white (#f8fafc)
- **Slate**: Gray shades for secondary text

#### Design System
- Consistent border-radius (rounded-xl, rounded-2xl)
- Glass-morphism effects (backdrop-blur, bg-opacity)
- Smooth transitions (150ms-300ms)
- Focus-visible rings for accessibility
- High contrast for readability

### 🔒 Security Features

#### Authentication
- JWT tokens with 7-day expiration
- Secure HTTP-only cookies (production)
- Bcrypt password hashing (10 rounds)
- Remember me functionality
- Auto-logout on 401 responses

#### Data Protection
- AES-256 encryption for local storage (crypto-js)
- XSS prevention with DOMPurify sanitization
- CSRF token validation on all requests
- Rate limiting (100 req/15min per IP)
- Password strength validation (zxcvbn-like)

#### Headers
- Content Security Policy (CSP)
- HTTPS-only redirects (production)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff

### 🌍 Internationalization (i18n)

#### Supported Languages
- **English (EN)**: Default
- **Spanish (ES)**: Español
- **French (FR)**: Français

#### Translated Elements
- UI labels (WPM, Accuracy, Start Test)
- Error messages
- Achievement descriptions
- Notifications
- Settings options

#### Language Switching
- Dropdown in settings page
- Persisted to localStorage
- No page reload required
- RTL support ready (for future Arabic/Hebrew)

### 🚀 Performance Optimizations

#### Code Splitting
- Route-based lazy loading (React.lazy)
- Vendor chunk separation (react, react-dom, axios)
- UI components chunk (framer-motion)
- Charts chunk (chart.js, react-chartjs-2)
- Suspense boundaries with loading spinners

#### Build Optimization
- Terser minification
- Tree-shaking unused code
- CSS purging (Tailwind JIT)
- No sourcemaps in production
- Gzip/Brotli compression ready

#### Runtime Performance
- Memoized calculations (useMemo, useCallback)
- Debounced input handlers
- Virtual scrolling for large lists (future)
- Image lazy loading with Intersection Observer

## 🛠️ Setup & Installation

### Prerequisites
```bash
Node.js 18+ 
npm 9+
MongoDB 7+ (or Docker)
Git
```

### Installation Steps

1. **Clone Repository**
```bash
git clone <repository-url>
cd "New folder (2)"
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

3. **Start MongoDB** (Option A: Docker)
```bash
docker-compose up -d
```

**OR** (Option B: Local MongoDB)
```bash
mongod --dbpath C:\data\db
```

4. **Seed Database**
```bash
npm run seed
```

5. **Start Backend**
```bash
npm run dev   # Development with nodemon
# OR
npm start     # Production
```

Backend runs on: `http://localhost:5000`

6. **Frontend Setup**
```bash
cd ../frontend
npm install
cp .env.example .env
# Verify VITE_API_URL=http://localhost:5000/api
```

7. **Start Frontend**
```bash
npm run dev   # Development
# OR
npm run build && npm run preview  # Production preview
```

Frontend runs on: `http://localhost:5173` (or 5174 if 5173 is busy)

8. **Open Browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
New folder (2)/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema with bcrypt
│   │   └── Text.js          # Typing text schema
│   ├── routes/
│   │   ├── auth.js          # /api/auth (register, login, me)
│   │   └── texts.js         # /api/texts (list, random, create)
│   ├── middleware/
│   │   └── auth.js          # JWT verification middleware
│   ├── utils/
│   │   └── seed.js          # Database seeder
│   ├── server.js            # Express app entry point
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── PageTransition.tsx
│   │   │   ├── MobileKeyboard.tsx    # Mobile only
│   │   │   ├── MobileNav.tsx         # Mobile only
│   │   │   └── ui/
│   │   │       ├── ProgressCard.tsx
│   │   │       └── ProgressChart.tsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx      # JWT auth, login, register
│   │   │   ├── ThemeContext.tsx     # Dark/light theme
│   │   │   ├── TypingContext.tsx    # Typing state
│   │   │   └── SocketContext.tsx    # Socket.IO multiplayer
│   │   ├── hooks/
│   │   │   ├── useTypingTest.ts
│   │   │   ├── useLocalStorage.ts
│   │   │   ├── useKeyboard.ts
│   │   │   ├── useGestures.ts       # Mobile gestures
│   │   │   └── useMobile.ts         # Mobile detection
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx      # Hero, features, testimonials
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── DashboardPage.tsx    # Stats, charts, quick actions
│   │   │   ├── TypingTestPage.tsx   # Main typing interface
│   │   │   ├── PracticePage.tsx     # Structured lessons
│   │   │   ├── LeaderboardPage.tsx  # Rankings
│   │   │   ├── ProfilePage.tsx      # User stats, achievements
│   │   │   ├── SettingsPage.tsx     # Preferences
│   │   │   ├── MultiplayerPage.tsx  # Realtime races (TODO)
│   │   │   └── NotFoundPage.tsx
│   │   ├── services/
│   │   │   ├── api.ts               # Axios instance + interceptors
│   │   │   └── typingService.ts     # Test API calls
│   │   ├── utils/
│   │   │   ├── typing/              # WPM, accuracy calculations
│   │   │   ├── achievements.ts      # Achievement logic
│   │   │   ├── gamification.ts      # XP, leveling
│   │   │   ├── sharing.ts           # Web Share API
│   │   │   ├── secureStorage.ts     # AES encryption
│   │   │   ├── sanitize.ts          # XSS prevention
│   │   │   ├── security.ts          # CSRF, rate limit
│   │   │   └── validation.ts        # Password strength
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── i18n.ts                  # i18next config
│   ├── index.html                   # SEO meta tags
│   ├── vite.config.ts               # Build optimization
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env
├── docker-compose.yml               # MongoDB container
├── README.md                        # This file
├── DESKTOP_README.md                # Desktop guide
├── MOBILE_GUIDE.md                  # Mobile guide
└── package.json
```

## 🎮 Usage Guide

### First Time Setup

1. **Register Account**
   - Navigate to `/register`
   - Provide username, email, password
   - Check "Remember me" for persistent login
   - Password must meet strength requirements (8+ chars, mixed case, numbers)

2. **Complete First Test**
   - Go to `/test`
   - Select mode (Time recommended for beginners)
   - Choose duration (30s or 60s)
   - Click on text area to focus
   - Start typing when ready
   - View results and stats

3. **Explore Dashboard**
   - View your progress charts
   - Check recent test history
   - See improvement deltas
   - Access quick actions

### Typing Test Workflow

1. **Configure Test**
   - Select mode: Time (duration-based), Words (word-count), Quote (famous quotes), Custom (paste text)
   - Set duration: 15s (sprint), 30s (standard), 60s (endurance), 120s (marathon)
   - Choose difficulty: Casual (common words), Competitive (mixed), Marathon (long texts)
   - Toggle visual effects as desired

2. **Type the Text**
   - Green characters = correct
   - Red characters = incorrect
   - Yellow highlight = current character
   - Backspace to correct errors
   - Progress bar shows completion

3. **View Results**
   - Final WPM and accuracy
   - Error breakdown
   - Comparison with previous tests
   - XP earned and achievements unlocked

4. **Improve Over Time**
   - Track progress on dashboard
   - Identify weak keys in session notes
   - Use practice mode for targeted improvement
   - Compete on leaderboards

### Practice Mode

1. **Beginner Track**
   - Home row mastery (ASDF JKL;)
   - Top row introduction (QWERTY UIOP)
   - Bottom row practice (ZXCVBNM)
   - Common words (the, and, for, etc.)

2. **Intermediate Track**
   - Capital letters and Shift key
   - Numbers and symbols
   - Punctuation practice
   - Common programming syntax

3. **Advanced Track**
   - Speed drills (100+ WPM target)
   - Accuracy focus (99%+ target)
   - Long-form passages
   - Technical vocabulary

4. **Custom Practice**
   - Import your own text
   - Focus on weak keys identified by system
   - Set daily session goals

### Multiplayer Races (Coming Soon)

1. Join a race room
2. Wait for other players (2-10)
3. Countdown starts (3-2-1-GO!)
4. Type the same text simultaneously
5. Real-time WPM updates for all players
6. First to finish wins
7. Post-race stats and replay

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/typing_app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
VITE_STORAGE_KEY=typomaster-encryption-key
```

### Browser Recommendations

**Best Experience:**
- Chrome 120+ (best performance)
- Edge 120+ (Chromium-based)
- Firefox 121+
- Safari 17+ (macOS only)

**Required Features:**
- JavaScript enabled
- Cookies enabled
- LocalStorage enabled
- WebSocket support (for multiplayer)

### Screen Resolution

**Recommended:**
- 1920x1080 (Full HD) or higher
- 1366x768 minimum

**Tested Resolutions:**
- 1920x1080 (Full HD)
- 2560x1440 (2K)
- 3840x2160 (4K)
- 1366x768 (HD)
- 1440x900 (MacBook Air)

## 🧪 Testing & Quality

### Manual Testing Checklist

- [ ] Register new account
- [ ] Login with correct credentials
- [ ] Login with incorrect credentials (should fail)
- [ ] Logout and verify redirect
- [ ] Complete 15s time test
- [ ] Complete 30s time test
- [ ] Complete 60s time test
- [ ] Check dashboard stats update
- [ ] View progress chart data
- [ ] Navigate to leaderboard
- [ ] View profile page
- [ ] Update settings preferences
- [ ] Change password
- [ ] Toggle theme (if implemented)
- [ ] Switch language (EN/ES/FR)
- [ ] Start practice lesson
- [ ] Test keyboard shortcuts
- [ ] Verify mobile nav hidden on desktop

### Performance Benchmarks

**Target Lighthouse Scores (Desktop):**
- Performance: 95+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

**Load Times:**
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.5s
- Total Blocking Time (TBT): < 200ms
- Cumulative Layout Shift (CLS): < 0.1

### Security Audit

```bash
# Check for vulnerabilities
cd backend && npm audit
cd ../frontend && npm audit

# Fix auto-fixable issues
npm audit fix

# Review package versions
npm outdated
```

## 🚀 Deployment

### Production Checklist

- [ ] Update `.env` with production values
- [ ] Change JWT_SECRET to strong random string
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas or managed MongoDB
- [ ] Enable HTTPS/SSL certificates
- [ ] Set up CDN for static assets
- [ ] Configure CORS for production domain
- [ ] Enable rate limiting on API routes
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics (PostHog, GA4)
- [ ] Test on multiple browsers
- [ ] Run Lighthouse audit
- [ ] Verify all API endpoints work
- [ ] Test authentication flow end-to-end

### Deployment Options

**Backend:**
- Heroku (easiest)
- Render (free tier available)
- Railway (modern, good DX)
- DigitalOcean App Platform
- AWS Elastic Beanstalk
- Google Cloud Run

**Frontend:**
- Vercel (recommended, best for React)
- Netlify (simple setup)
- Cloudflare Pages (fast CDN)
- AWS S3 + CloudFront
- GitHub Pages (static only)

**Database:**
- MongoDB Atlas (free tier 512MB)
- DigitalOcean Managed MongoDB
- AWS DocumentDB
- Self-hosted on VPS

### Continuous Integration

**Recommended GitHub Actions:**
```yaml
name: CI/CD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: cd backend && npm install
      - name: Run tests
        run: npm test
      - name: Build frontend
        run: cd frontend && npm install && npm run build
  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to production
        run: # your deployment script
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB with `docker-compose up -d` or ensure local MongoDB is running

**Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Kill process on port 5000 or change PORT in .env

**JWT Invalid**
```
Error: jwt malformed
```
**Solution:** Clear localStorage/cookies and login again

### Frontend Issues

**API Network Error**
```
Error: Network Error
```
**Solution:** Verify backend is running on correct port (5000)

**White Screen**
```
Blank page after npm run build
```
**Solution:** Check console for errors, verify base path in vite.config.ts

**Charts Not Rendering**
```
Canvas element not found
```
**Solution:** Ensure Chart.js and react-chartjs-2 are installed correctly

### Performance Issues

**Slow Typing Input**
```
Laggy character rendering
```
**Solution:** Disable visual effects (confetti, rainbow), check browser performance

**High Memory Usage**
```
Browser tab consuming > 500MB RAM
```
**Solution:** Close other tabs, disable browser extensions, update browser

## 📚 API Documentation

### Authentication Endpoints

**POST /api/auth/register**
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**POST /api/auth/login**
```json
Request:
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response: (same as register)
```

**GET /api/auth/me**
```
Headers: { Authorization: "Bearer <token>" }

Response:
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Text Endpoints

**GET /api/texts**
```
Response:
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Practice Text 1",
    "body": "The quick brown fox jumps...",
    "difficulty": "easy"
  },
  ...
]
```

**GET /api/texts/random**
```
Query: ?difficulty=easy|medium|hard

Response:
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Practice Text 1",
  "body": "The quick brown fox jumps...",
  "difficulty": "easy"
}
```

**POST /api/texts/create** (Auth Required)
```json
Request:
{
  "title": "Custom Text",
  "body": "Your custom typing text here...",
  "difficulty": "medium"
}

Response:
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Custom Text",
  "body": "Your custom typing text here...",
  "difficulty": "medium"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 👨‍💻 Credits

**Made by yash vijay**

- GitHub: [Your GitHub]
- Twitter: [Your Twitter]
- Website: [Your Website]

---

## 🔮 Roadmap

### V1.1 (Q1 2026)
- [ ] Realtime multiplayer races (Socket.IO)
- [ ] Friends system and social features
- [ ] Activity feed and notifications
- [ ] Custom text import from URL
- [ ] Export stats to CSV/PDF

### V1.2 (Q2 2026)
- [ ] Voice typing mode
- [ ] Code snippet typing (syntax highlighting)
- [ ] Typing games and mini-challenges
- [ ] Team competitions
- [ ] Advanced analytics (heatmaps, error patterns)

### V2.0 (Q3 2026)
- [ ] AI-powered personalized lessons
- [ ] Typing tutor with real-time feedback
- [ ] Integration with typing hardware (mechanical keyboards)
- [ ] Native desktop app (Electron)
- [ ] Offline mode (PWA)

---

**Documentation Version:** 1.0.0  
**Last Updated:** December 30, 2025  
**TypoMaster Version:** 1.0.0
