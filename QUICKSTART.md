# 🚀 Quick Start Guide - KBT BlueMaterials

## Installation Complete! ✅

All dependencies have been installed successfully. Your project is ready to run.

## 📍 Project Location
```
c:\Users\User\OneDrive\Desktop\web-kbt
```

## ▶️ How to Run

### Option 1: Development Mode (Recommended)
```bash
cd c:\Users\User\OneDrive\Desktop\web-kbt
npm run dev
```

This starts the server with auto-reload on file changes.

### Option 2: Production Mode
```bash
cd c:\Users\User\OneDrive\Desktop\web-kbt
npm start
```

## 🌐 Access the Application

Once the server is running, open your browser and go to:
```
http://localhost:5000
```

## 👤 Admin Login

**Email**: `kkmine2118@gmail.com`
**Password**: `1123456782`

*Note: Change these credentials in production!*

## 📱 Customer Access

No login required! Simply enter:
- **Name**: Your name
- **Phone/Email**: Your contact information

## 📊 Features Available

### Admin Dashboard
- ✅ View and manage products
- ✅ Manage inventory and stock
- ✅ View sales analytics and profit reports
- ✅ Track and update orders
- ✅ View customer contact information

### Customer Portal
- ✅ Browse all available products
- ✅ Search and filter products
- ✅ View product details
- ✅ Place orders via WhatsApp
- ✅ Track your orders using Tracking ID
- ✅ Leave product reviews

## 🗄️ Database

**MongoDB Database**: `KBT_BlueMetal_DB`

Connection details are already configured. Collections include:
- Products
- Users
- Trackings
- Reviews

## 🔥 Firebase Authentication

Firebase configuration is included for web-based authentication:
- Project: `mit024-kirubakaranv`
- Authentication is optional (basic email/password admin login included)

## 📝 File Structure

```
web-kbt/
├── public/
│   └── index.html           # Frontend application (HTML + CSS + JS)
├── models/
│   ├── Product.js           # Product database model
│   ├── User.js              # User database model
│   ├── Tracking.js          # Order tracking model
│   └── Review.js            # Customer review model
├── routes/
│   ├── auth.js              # Authentication endpoints
│   ├── products.js          # Product management endpoints
│   ├── tracking.js          # Tracking endpoints
│   └── reviews.js           # Review endpoints
├── server.js                # Main Express server
├── package.json             # Dependencies list
├── .env                     # Environment configuration
└── README.md                # Full documentation
```

## 🔧 Environment Variables

All necessary environment variables are already set in `.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://kkmine2118_db_user:beVzfKB26TTVwpHU@clusterkbt.0cq0a6j.mongodb.net/KBT_BlueMetal_DB
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
FIREBASE_PROJECT_ID=mit024-kirubakaranv
```

## 🐛 Troubleshooting

### Port 5000 Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

### MongoDB Connection Issues
- Verify internet connection (MongoDB Atlas requires it)
- Check that your IP is whitelisted in MongoDB Atlas
- Connection string is already configured correctly

### npm Packages Not Found
```bash
# Reinstall dependencies
rm -r node_modules
npm install
```

## 📞 Support

For questions or issues:
- **Phone**: 7418134759
- **WhatsApp**: 7418134759
- **Instagram**: @kirubakaran

## 🎯 Next Steps

1. Start the server: `npm run dev`
2. Open browser: `http://localhost:5000`
3. Login as admin or browse as customer
4. Add sample products through admin dashboard
5. Test order tracking and customer features

## 📚 Full Documentation

See `README.md` for complete API documentation, database schemas, and deployment instructions.

---

**Ready to go! Happy coding! 🚀**
