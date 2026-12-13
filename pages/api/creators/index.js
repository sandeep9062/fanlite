import dbConnect from '../../../lib/dbConnect';
import Creator from '../../../models/Creator';
import { getUserFromRequest } from '../../../lib/auth';

export default async function handler(req, res) {
  const authUser = getUserFromRequest(req);
  if (!authUser) return res.status(401).json({ error: 'Please log in' });
  if (authUser.role !== 'creator') {
    return res.status(403).json({ error: 'Only creator accounts can create a profile' });
  }

  await dbConnect();

  if (req.method === 'POST') {
    const { username, bio, monthlyPrice } = req.body;

    if (!username || !/^[a-z0-9_]{3,30}$/.test(username)) {
      return res.status(400).json({
        error: 'Username must be 3-30 characters: lowercase letters, numbers, underscores only',
      });
    }

    const existing = await Creator.findOne({ username });
    if (existing) {
      return res.status(409).json({ error: 'That username is already taken' });
    }

    const creator = await Creator.create({
      user: authUser.userId,
      username,
      bio: bio || '',
      monthlyPrice: monthlyPrice && monthlyPrice >= 9 ? monthlyPrice : 99,
    });

    return res.status(201).json({ creator });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
