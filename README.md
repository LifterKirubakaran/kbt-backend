# KBT BlueMaterials & Suppliers - Full Stack Application

A complete ordering and management system for construction materials with admin dashboard, customer portal, real-time tracking, and Firebase authentication.

## 🚀 Features

- **Admin Dashboard**: Manage products, inventory, analyze sales, track orders
- **Customer Portal**: Browse products, place orders, track shipments
- **Firebase Authentication**: Secure user authentication and management
- **MongoDB Database**: Reliable data storage for all operations
- **Real-time Order Tracking**: Track orders through different stages
- **Product Management**: Add, edit, delete products with images
- **Review System**: Customer reviews and admin replies
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **WhatsApp Integration**: Direct order placement via WhatsApp

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (database already configured)
- Firebase account (optional, for enhanced authentication)

## 🛠️ Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `firebase-admin` - Firebase authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment configuration
- `uuid` - Unique ID generation
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication

### 2. Environment Configuration

The `.env` file is already configured with:
- **MongoDB Connection**: `mongodb+srv://kkmine2118_db_user:beVzfKB26TTVwpHU@clusterkbt.0cq0a6j.mongodb.net/KBT_BlueMetal_DB`
- **Database**: `KBT_BlueMetal_DB`
- **Firebase Project**: `mit024-kirubakaranv`

No additional configuration needed for basic setup!

## 🚀 Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

This requires nodemon. If you haven't installed it globally:

```bash
npm install --save-dev nodemon
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000`

## 📱 Accessing the Application

Once the server is running:

- **Frontend**: `http://localhost:5000`
- **Admin Login**: Use email/password authentication
- **Customer Access**: No credentials needed, just enter name and contact

### Default Admin Credentials (Development)

- **Email**: `kkmine2118@gmail.com`
- **Password**: `1123456782`

*Note: These credentials are configured in Firebase authentication!*

## 📡 API Endpoints

### Authentication
- `POST /api/auth/admin-login` - Admin login
- `POST /api/auth/firebase-login` - Firebase user authentication
- `GET /api/auth/me` - Get current user info

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `GET /api/products/search/:query` - Search products

### Tracking
- `GET /api/trackings` - Get all trackings (admin only)
- `GET /api/trackings/:trackingId` - Get tracking by ID
- `POST /api/trackings` - Create tracking
- `PUT /api/trackings/:trackingId/stage` - Update tracking stage

### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:reviewId` - Update review (admin only)
- `DELETE /api/reviews/:reviewId` - Delete review (admin only)

## 📊 Database Schema

### Products Collection
```javascript
{
  name: String,
  price: Number,
  quantity: Number,
  imageUrl: String,
  description: String,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Users Collection
```javascript
{
  uid: String,
  email: String,
  name: String,
  phone: String,
  role: String (admin/user),
  passwordHash: String,
  createdAt: Date
}
```

### Tracking Collection
```javascript
{
  trackingId: String,
  userId: ObjectId,
  userName: String,
  products: Array,
  totalPrice: Number,
  orderReceived: Date,
  productLoading: Date,
  outForDelivery: Date,
  delivered: Date,
  status: String,
  createdAt: Date
}
```

### Reviews Collection
```javascript
{
  productId: ObjectId,
  userId: ObjectId,
  userName: String,
  rating: Number,
  reviewText: String,
  adminReply: String,
  createdAt: Date
}
```

## 🔐 Authentication

### JWT Tokens
All authenticated endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <JWT_TOKEN>
```

### Firebase Integration
For Firebase authentication, verify ID tokens using:
```
POST /api/auth/firebase-login
Body: { "idToken": "FIREBASE_ID_TOKEN" }
```

## 🎯 Admin Features

1. **Dashboard Home**: Overview of products, orders, and reviews
2. **Products Management**: Add, edit, delete products
3. **Stock Management**: View and manage inventory with PDF export
4. **Sales Analysis**: View date-wise sales and profit analysis
5. **Order Tracking**: Update order status through delivery stages
6. **Contact Management**: Manage contact information

## 👥 Customer Features

1. **Home**: Browse featured products and categories
2. **Products**: Search and filter products
3. **Order Tracking**: Track orders using tracking ID
4. **Contact**: Direct communication options (phone, WhatsApp, Instagram)
5. **Product Details**: View product information and customer reviews

## 🔧 Configuration

### MongoDB
- Connection: Already configured in `.env`
- Database: `KBT_BlueMetal_DB`
- Collections: Products, Users, Trackings, Reviews

### Firebase (Optional)
Add these credentials to `.env` for Firebase Admin SDK:
- `FIREBASE_PRIVATE_KEY_ID`
- `FIREBASE_PRIVATE_KEY`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_CLIENT_ID`

Get these from: Firebase Console → Project Settings → Service Accounts

### JWT Secret
Default: `your-super-secret-jwt-key-change-in-production-12345`
Change in production environment!

## 📱 Frontend Technologies

- HTML5
- Tailwind CSS (v3.4.17)
- Vanilla JavaScript (ES6+)
- Chart.js - Sales analytics
- Responsive design with mobile-first approach

## 🔄 Deployment

### Heroku Deployment Steps

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=<your_connection_string>
   heroku config:set JWT_SECRET=<secure_key>
   ```
5. Deploy: `git push heroku main`

### Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t kbt-bluematerials .
docker run -p 5000:5000 <your-image>
```

## 📝 Project Structure

```
web-kbt/
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables
├── public/
│   └── index.html        # Frontend application
├── models/
│   ├── Product.js        # Product schema
│   ├── User.js           # User schema
│   ├── Tracking.js       # Tracking schema
│   └── Review.js         # Review schema
├── routes/
│   ├── auth.js           # Authentication routes
│   ├── products.js       # Product routes
│   ├── tracking.js       # Tracking routes
│   └── reviews.js        # Review routes
└── README.md             # This file
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Issues
- Verify connection string in `.env`
- Check IP whitelist in MongoDB Atlas
- Ensure database name is correct

### CORS Errors
- Frontend and backend URLs must match
- Update CORS origins in `server.js` if needed

### Firebase Authentication
- Verify Firebase configuration in `.env`
- Check Firebase project settings
- Ensure ID tokens are valid

## 📞 Contact

**KBT BlueMaterials & Suppliers**
- Phone: 7418134759
- WhatsApp: 7418134759
- Instagram: @kirubakaran

## 📄 License

MIT License - Feel free to use this project for commercial and personal use.

## 🎉 Success!

Your KBT BlueMaterials application is ready! 

Start the server and access `http://localhost:5000` in your browser.

**Admin Login:**
- Email: `kkmine2118@gmail.com`
- Password: `1123456782`

**Happy coding! 🚀**
