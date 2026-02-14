import express from 'express';
import Tracking from '../models/Tracking.js';
import { verifyToken } from './auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Get all trackings (admin only)
router.get('/', verifyToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can view all trackings' });
    }

    const trackings = await Tracking.find().populate('userId').sort({ createdAt: -1 });
    res.json(trackings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trackings', message: error.message });
  }
});

// Get specific tracking
router.get('/:trackingId', async (req, res) => {
  try {
    const tracking = await Tracking.findOne({ trackingId: req.params.trackingId });
    
    if (!tracking) {
      return res.status(404).json({ error: 'Tracking not found' });
    }

    res.json(tracking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tracking', message: error.message });
  }
});

// Create new tracking
router.post('/', async (req, res) => {
  try {
    const { userId, userName, products, totalPrice, notes } = req.body;

    // Generate unique tracking ID
    const trackingId = `TRK-${Date.now()}-${uuidv4().substring(0, 8).toUpperCase()}`;

    const tracking = new Tracking({
      trackingId,
      userId,
      userName: userName || 'Guest',
      products: products || [],
      totalPrice: totalPrice || 0,
      notes,
      status: 'pending',
      orderReceived: new Date()
    });

    await tracking.save();

    res.status(201).json({
      message: 'Tracking created successfully',
      tracking
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create tracking', message: error.message });
  }
});

// Update tracking stage (admin only)
router.put('/:trackingId/stage', verifyToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can update tracking' });
    }

    const { stage } = req.body;
    const tracking = await Tracking.findOne({ trackingId: req.params.trackingId });
    
    if (!tracking) {
      return res.status(404).json({ error: 'Tracking not found' });
    }

    // Update the appropriate stage
    const now = new Date();
    switch (stage) {
      case 1:
        tracking.orderReceived = now;
        tracking.status = 'pending';
        break;
      case 2:
        tracking.productLoading = now;
        tracking.status = 'loading';
        break;
      case 3:
        tracking.outForDelivery = now;
        tracking.status = 'in-transit';
        break;
      case 4:
        tracking.delivered = now;
        tracking.status = 'delivered';
        break;
      default:
        return res.status(400).json({ error: 'Invalid stage' });
    }

    await tracking.save();

    res.json({
      message: 'Tracking updated successfully',
      tracking
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update tracking', message: error.message });
  }
});

// Update full tracking (admin only)
router.put('/:trackingId', verifyToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can update tracking' });
    }

    const { status, notes, products, totalPrice } = req.body;
    const tracking = await Tracking.findOne({ trackingId: req.params.trackingId });
    
    if (!tracking) {
      return res.status(404).json({ error: 'Tracking not found' });
    }

    if (status) tracking.status = status;
    if (notes !== undefined) tracking.notes = notes;
    if (products) tracking.products = products;
    if (totalPrice !== undefined) tracking.totalPrice = totalPrice;

    await tracking.save();

    res.json({
      message: 'Tracking updated successfully',
      tracking
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update tracking', message: error.message });
  }
});

// Get user trackings
router.get('/user/:userId', async (req, res) => {
  try {
    const trackings = await Tracking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(trackings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user trackings', message: error.message });
  }
});

export default router;
