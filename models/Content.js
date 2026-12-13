import mongoose from 'mongoose';

const ContentSchema = new mongoose.Schema({
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'Creator', required: true },
  type: { type: String, enum: ['image', 'video', 'text'], required: true },
  caption: { type: String, default: '' },
  mediaUrl: { type: String, default: '' }, // S3 object URL (served via signed URL when locked)
  locked: { type: Boolean, default: true }, // false = free preview content
  createdAt: { type: Date, default: Date.now },
});

ContentSchema.index({ creator: 1, createdAt: -1 });

export default mongoose.models.Content || mongoose.model('Content', ContentSchema);
