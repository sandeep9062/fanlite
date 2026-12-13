import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema({
  fan: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'Creator', required: true },
  razorpaySubscriptionId: { type: String, required: true },
  status: {
    type: String,
    enum: ['created', 'active', 'cancelled', 'paused', 'expired'],
    default: 'created',
  },
  startDate: { type: Date },
  currentPeriodEnd: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

// A fan can only have one active subscription per creator
SubscriptionSchema.index({ fan: 1, creator: 1 }, { unique: true });

export default mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);
