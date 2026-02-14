import mongoose from 'mongoose';

const trackingSchema = new mongoose.Schema({
  trackingId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  userName: {
    type: String,
    default: 'Guest'
  },
  products: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    quantity: Number,
    price: Number
  }],
  totalPrice: {
    type: Number,
    default: 0
  },
  orderReceived: {
    type: Date,
    default: Date.now
  },
  productLoading: Date,
  outForDelivery: Date,
  delivered: Date,
  status: {
    type: String,
    enum: ['pending', 'loading', 'in-transit', 'delivered'],
    default: 'pending'
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Tracking', trackingSchema);
