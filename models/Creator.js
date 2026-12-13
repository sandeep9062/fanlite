import mongoose from 'mongoose';

const CreatorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true }, // public URL: /username
  bio: { type: String, default: '', maxlength: 280 },
  profileImageUrl: { type: String, default: '' },
  monthlyPrice: { type: Number, required: true, default: 99 }, // in INR
  razorpayPlanId: { type: String, default: '' }, // set once Razorpay plan is created for this creator
  subscriberCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Creator || mongoose.model('Creator', CreatorSchema);
