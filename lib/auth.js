import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

// Reads the token from the request cookies (use in API routes / getServerSideProps)
export function getUserFromRequest(req) {
  const token = req.cookies?.token;
  if (!token) return null;
  return verifyToken(token);
}
