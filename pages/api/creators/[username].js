import dbConnect from '../../../lib/dbConnect';
import Creator from '../../../models/Creator';
import Content from '../../../models/Content';
import Subscription from '../../../models/Subscription';
import { getUserFromRequest } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { username } = req.query;
  await dbConnect();

  const creator = await Creator.findOne({ username }).lean();
  if (!creator) return res.status(404).json({ error: 'Creator not found' });

  // Check if the requesting fan (if logged in) has an active subscription
  const authUser = getUserFromRequest(req);
  let isSubscriber = false;
  if (authUser) {
    const sub = await Subscription.findOne({
      fan: authUser.userId,
      creator: creator._id,
      status: 'active',
    }).lean();
    isSubscriber = !!sub;
  }

  const content = await Content.find({ creator: creator._id }).sort({ createdAt: -1 }).lean();

  // Hide the actual mediaUrl for locked content if the viewer isn't subscribed
  const safeContent = content.map((item) => ({
    _id: item._id,
    type: item.type,
    caption: item.caption,
    locked: item.locked,
    createdAt: item.createdAt,
    mediaUrl: item.locked && !isSubscriber ? null : item.mediaUrl,
  }));

  return res.status(200).json({ creator, content: safeContent, isSubscriber });
}
