# Car Wash Management System

A modern car wash management application with separate backend and frontend, using Node.js, Express, MongoDB, and vanilla JavaScript.

## 🚀 Features

- **User Authentication**: Register and login with JWT tokens
- **Service Booking**: Select multiple car wash services and book appointments
- **Order Tracking**: Users can view their service booking history
- **Admin Dashboard**: Manage all service requests, mark as completed, or delete
- **Secure**: Password hashing with bcrypt, JWT authentication
- **Modern Stack**: No XAMPP required, runs with simple npm commands

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Either:
  - Local MongoDB installation - [Download here](https://www.mongodb.com/try/download/community)
  - OR MongoDB Atlas (cloud) - [Sign up free](https://www.mongodb.com/cloud/atlas)

## 🛠️ Installation

### 1. Clone or Navigate to Project Directory

```bash
cd "c:\Users\anjan\OneDrive\Desktop\car wash management project"
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` folder:

```bash
copy .env.example .env
```

Then edit the `.env` file with your settings:

```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/carwash

# For MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/carwash

JWT_SECRET=your_random_secret_key_123456
PORT=5000

# Admin credentials
ADMIN_EMAIL=admin@carwash.com
ADMIN_PASSWORD=admin123
```

**Important**: Change the `JWT_SECRET` to a random string for security!

### 4. Start MongoDB (if using local MongoDB)

```bash
# Start MongoDB service
mongod
```

Or if you're using MongoDB Atlas, skip this step.

### 5. Start the Backend Server

```bash
# Make sure you're in the backend folder
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server is running on port 5000
```

### 6. Open the Frontend

You have two options:

**Option A: Using Live Server (Recommended)**
- Install "Live Server" extension in VS Code
- Right-click `frontend/index.html` and select "Open with Live Server"
- It will open at `http://127.0.0.1:5500/frontend/index.html`

**Option B: Direct File Opening**
- Simply double-click `frontend/index.html`
- Note: If you see CORS errors, you'll need to use Live Server or a local web server

## 📖 Usage Guide

### For Users

1. **Register an Account**
   - Go to the registration page
   - Enter your name, email, mobile number, and password
   - Click "Register"

2. **Login**
   - Enter your registered email and password
   - Click "Login"

3. **Book a Service**
   - Select services you need
   - Enter your car number, mobile, and address
   - Submit the booking

4. **View Orders**
   - Click "View Orders" button to see your booking history

### For Admin

1. **Admin Login**
   - Click "Admin Login" on the login page
   - Use the credentials from your `.env` file (default: admin@carwash.com / admin123)

2. **Manage Requests**
   - View all service requests
   - Mark services as completed/undo
   - Delete service requests

## 🏗️ Project Structure

```
car-wash-management/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── ServiceRequest.js     # Service request schema
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── services.js           # Service booking routes
│   │   └── admin.js              # Admin routes
│   ├── middleware/
│   │   └── auth.js               # JWT authentication
│   ├── server.js                 # Express server
│   ├── package.json
│   └── .env                      # Environment variables
├── frontend/
│   ├── assets/
│   │   └── images/               # All images
│   ├── js/
│   │   └── auth.js               # Auth utilities
│   ├── index.html                # Login page
│   ├── register.html             # Registration
│   ├── home.html                 # Service booking
│   ├── orders.html               # User orders
│   ├── admin-login.html          # Admin login
│   └── admin-dashboard.html      # Admin dashboard
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Services
- `POST /api/services/book` - Book a service
- `GET /api/services/my-orders` - Get user's orders
- `GET /api/services/prices` - Get service prices

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/requests` - Get all requests
- `PUT /api/admin/requests/:id/toggle-status` - Toggle completion status
- `DELETE /api/admin/requests/:id` - Delete request

## 🎨 Service Pricing

- Car Wash & Detailing: ₹1500
- Oil Change & Maintenance: ₹500
- Engine Diagnostics: ₹600
- Tire Check & Replacement: ₹300
- Brake Inspection & Repair: ₹200

## 🐛 Troubleshooting

### Backend won't start
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists with correct values

### Frontend shows "Network error"
- Ensure backend server is running on port 5000
- Check browser console for CORS errors
- Try using Live Server instead of opening HTML directly

### Can't login
- Clear browser localStorage: Open dev tools → Application → Local Storage → Clear
- Check if backend is receiving the request in terminal

### MongoDB connection error
- Verify MongoDB is running: `mongod` or check MongoDB service
- Check connection string in `.env`
- For Atlas: Verify network access and credentials

## 🔐 Security Notes

- Change `JWT_SECRET` in `.env` to a strong random string
- Change default admin credentials before deploying
- Never commit `.env` file to version control
- Use HTTPS in production

## 📝 License

This project is for educational purposes.

## 👨‍💻 Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify all prerequisites are installed
3. Check backend terminal for error messages
4. Check browser console for frontend errors

---

**Enjoy managing your car wash business! 🚗💦**
