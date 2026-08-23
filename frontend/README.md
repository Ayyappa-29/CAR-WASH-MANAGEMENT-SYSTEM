# Car Wash Management - React Frontend

This is the React.js frontend for the Car Wash Management System, built with Vite, React Router, and Axios.

## 🚀 Features

- **Modern React Architecture**: Uses functional components and hooks
- **React Router**: Client-side routing for seamless navigation
- **Context API**: Global authentication state management
- **Axios**: HTTP client with interceptors for API calls
- **Protected Routes**: Authentication-required pages
- **Responsive Design**: Works on desktop and mobile devices
- **Same UI/UX**: Preserved all original designs and animations

## 📦 Tech Stack

- **React** 18.x
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling (same as original)

## 🛠️ Installation & Running

### 1. Install Dependencies

```bash
cd frontend-react
npm install
```

### 2. Configure Environment

The `.env` file is already created with the default backend URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Update if your backend runs on a different port.

### 3. Start Development Server

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

The optimized build will be created in the `dist/` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend-react/
├── public/
│   └── images/              # All app images
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx  # Global auth state
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx         # Service booking
│   │   ├── Orders.jsx
│   │   ├── AdminLogin.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/
│   │   └── api.js           # Axios instance
│   ├── styles/
│   │   ├── Auth.css
│   │   ├── Register.css
│   │   ├── Home.css
│   │   ├── Orders.css
│   │   ├── AdminLogin.css
│   │   └── AdminDashboard.css
│   ├── App.jsx              # Routes
│   ├── main.jsx             # Entry point
│   └── index.css
├── .env
├── package.json
└── vite.config.js
```

## 🔗 Routes

| Route | Component | Protected | Description |
|-------|-----------|-----------|-------------|
| `/` | Login | Public | User login |
| `/register` | Register | Public | User registration |
| `/home` | Home | Yes | Service booking |
| `/orders` | Orders | Yes | User's orders |
| `/admin-login` | AdminLogin | Public | Admin login |
| `/admin-dashboard` | AdminDashboard | Admin | Admin dashboard |

## 🔐 Authentication

Authentication is handled via:
- **JWT tokens** stored in localStorage
- **AuthContext** provides global auth state
- **ProtectedRoute** component guards authenticated routes
- **Axios interceptors** automatically add auth tokens to requests

## 🎨 Styling

All original CSS has been preserved and adapted to work with React components. Each page has its own CSS file in `src/styles/`.

## 🔄 API Integration

The app connects to the backend API via Axios:
- Base URL configured in `.env`
- Automatic token injection via interceptors
- Automatic logout on 401 errors
- Error handling for network issues

## 🚦 Running the Full Stack

1. **Start Backend** (in separate terminal):
   ```bash
   cd backend
   npm start
   ```

2. **Start Frontend**:
   ```bash
   cd frontend-react
   npm run dev
   ```

3. Open browser to `http://localhost:5173`

## ✅ Key Differences from Vanilla JS Version

| Aspect | Vanilla JS | React |
|--------|------------|-------|
| **Structure** | Multiple HTML files | Single Page App (SPA) |
| **Routing** | File-based | React Router |
| **State** | localStorage + manual | Context API + hooks |
| **Reusability** | Copy-paste | Reusable components |
| **Build** | None | Vite bundler |
| **Dev Server** | Static files | HMR dev server |

## 🐛 Troubleshooting

### Port already in use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### CORS errors
Make sure backend CORS is enabled for `http://localhost:5173`

### Can't connect to backend
- Verify backend is running on port 5000
- Check `.env` file has correct `VITE_API_URL`

---

**Built with ⚛️ React and ❤️**
