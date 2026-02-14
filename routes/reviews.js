import express from 'express';
import Review from '../models/Review.js';
import Product from '../models/Product.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get all reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find().populate('productId', 'name').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews', message: error.message });
  }
});

// Get reviews for a product
router.get('/product/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews', message: error.message });
  }
});

// Create review
router.post('/', async (req, res) => {
  try {
    const { productId, userId, userName, rating, reviewText } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Validate review data
    if (!reviewText || !userName) {
      return res.status(400).json({ error: 'Review text and user name are required' });
    }

    const review = new Review({
      productId,
      userId,
      userName,
      rating: rating || 5,
      reviewText
    });

    await review.save();

    res.status(201).json({
      message: 'Review created successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review', message: error.message });
  }
});

// Update review (admin only)
router.put('/:reviewId', verifyToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can update reviews' });
    }

    const { adminReply } = req.body;
    const review = await Review.findById(req.params.reviewId);
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    if (adminReply !== undefined) {
      review.adminReply = adminReply;
    }

    await review.save();

    res.json({
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review', message: error.message });
  }
});

// Delete review (admin only)
router.delete('/:reviewId', verifyToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Only admins can delete reviews' });
    }

    const review = await Review.findByIdAndDelete(req.params.reviewId);
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json({
      message: 'Review deleted successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review', message: error.message });
  }
});

// Get product average rating
router.get('/rating/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId });
    
    if (reviews.length === 0) {
      return res.json({ productId: req.params.productId, averageRating: 0, reviewCount: 0 });
    }

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;

    res.json({
      productId: req.params.productId,
      averageRating: averageRating.toFixed(1),
      reviewCount: reviews.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rating', message: error.message });
  }
});

export default router;
