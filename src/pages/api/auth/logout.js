export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  // Clear the HTTP-only JWT cookie
  res.setHeader(
    'Set-Cookie',
    'token=; Path=/; HttpOnly; Max-Age=0; SameSite=Strict;'
  );

  return res.status(200).json({ success: true, message: 'Logged out' });
}


