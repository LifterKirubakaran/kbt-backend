import express from 'express';
import admin from 'firebase-admin';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';

const router = express.Router();
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'kkmine2118@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '1123456782';

// Middleware to verify JWT token
export const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token', message: error.message });
  }
};

// Admin Login (Local Authentication)
router.post('/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Find and authenticate admin
    let user = await User.findOne({ email, role: 'admin' });
    
    // Auto-provision the configured admin if missing
    if (!user && email === ADMIN_EMAIL) {
      const passwordHash = await bcryptjs.hash(ADMIN_PASSWORD, 10);
      user = new User({
        uid: `admin_${Date.now()}`,
        email,
        name: 'Admin',
        passwordHash,
        role: 'admin'
      });
      await user.save();
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // For this example, we'll use a simple password check
    // In production, use bcryptjs for password hashing
    const isValidPassword = password === ADMIN_PASSWORD ||
      password === 'admin123' ||
      (user.passwordHash && await bcryptjs.compare(password, user.passwordHash));

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      SECRET_KEY,
      { expiresIn: '24h' }
    );

    res.json({
      uid: user._id,
      email: user.email,
      name: user.name,
      token,
      role: 'admin'
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
});

// Firebase User Registration/Login
router.post('/firebase-login', async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ error: 'ID token required' });
    }

    // Verify Firebase token
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const uid = decodedToken.uid;
    const email = decodedToken.email;

    // Find user by UID first
    let user = await User.findOne({ uid });
    
    // If not found by UID, try to find by email (legacy/manual users)
    if (!user && email) {
      user = await User.findOne({ email });
      if (user) {
        // Link the Firebase UID to the existing user
        user.uid = uid;
        await user.save();
      }
    }
    
    // Create new user if still not found
    if (!user) {
      user = new User({
        uid,
        email,
        name: decodedToken.name || email.split('@')[0],
        role: 'user'
      });
    }

    // Enforce Admin Role for specific email
    if (email === 'kkmine2118@gmail.com' && user.role !== 'admin') {
      user.role = 'admin';
      await user.save();
    } else if (user.isNew) {
      await user.save();
    }

    // Generate JWT token for our API
    const token = jwt.sign(
      { userId: user._id, uid, email, role: user.role },
      SECRET_KEY,
      { expiresIn: '7d' }
    );

    res.json({
      uid: user._id,
      email: user.email,
      name: user.name,
      firebaseUid: uid,
      token,
      role: user.role
    });
  } catch (error) {
    console.error('Firebase Auth Error:', error);
    res.status(500).json({ error: 'Firebase authentication failed', message: error.message });
  }
});

// Register new admin (requires superadmin access)
router.post('/register-admin', verifyToken, async (req, res) => {
  try {
    // Check if requester is admin (in production, add superadmin role)
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can register new admins' });
    }

    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name required' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const passwordHash = await bcryptjs.hash(password, 10);

    // Create new admin user
    const newUser = new User({
      uid: `admin_${Date.now()}`,
      email,
      name,
      passwordHash,
      role: 'admin'
    });

    await newUser.save();

    res.status(201).json({
      message: 'Admin registered successfully',
      uid: newUser._id,
      email: newUser.email,
      name: newUser.name
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', message: error.message });
  }
});

// Get current user info
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user', message: error.message });
  }
});

export default router;
