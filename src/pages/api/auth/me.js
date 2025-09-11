import jwt from 'jsonwebtoken';

export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  
  // Get the token from the cookies
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ success: false, message: 'Not authenticated' });

  // Verify the token
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ success: true, email: payload.email });
  } catch (e) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
}


