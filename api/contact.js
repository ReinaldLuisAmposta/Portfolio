// Vercel serverless function: POST /api/contact
// Sends the message to your inbox through Resend (https://resend.com).
// Set these in Vercel > Project > Settings > Environment Variables:
//   RESEND_API_KEY  (required)  your Resend API key
//   CONTACT_TO      (optional)  where messages go, default reinamposta@gmail.com
//   CONTACT_FROM    (optional)  sender, default "Portfolio <onboarding@resend.dev>"

const MAX = { name: 80, email: 120, message: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();

  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return res.status(200).json({ ok: true });

  if (!name || !email || !message) return res.status(400).json({ ok: false, error: 'Please fill in every field.' });
  if (!EMAIL.test(email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return res.status(400).json({ ok: false, error: 'One of the fields is too long.' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(501).json({ ok: false, error: 'The contact form is not configured yet.' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'reinamposta@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name}`.slice(0, 120),
        html: `<p><strong>${esc(name)}</strong> (${esc(email)}) wrote:</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: 'The message could not be sent. Please email me directly.' });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'The message could not be sent. Please email me directly.' });
  }
};

function safeParse(s) { try { return JSON.parse(s); } catch (e) { return {}; } }
