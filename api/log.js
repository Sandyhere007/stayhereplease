export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { action, detail, time } = req.body || {};

  console.log(
    JSON.stringify({
      event: 'USER_CHOICE',
      action: action || 'unknown',
      detail: detail || '',
      time: time || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    })
  );

  return res.status(200).json({ ok: true });
}