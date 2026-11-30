require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || false, methods: ['POST'] }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, standardHeaders: true, legacyHeaders: false,
  message: { ok: false, error: 'Too many messages. Please try again later.' } });

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD }
});

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/api/contact', limiter, async (req, res) => {
  const { name = '', email = '', message = '', website = '' } = req.body || {};
  if (website) return res.json({ ok: true });            // honeypot: bots fill this hidden field
  if (!name.trim() || !emailRe.test(email) || !message.trim()) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, a valid email and a message.' });
  }
  if (name.length > 100 || email.length > 150 || message.length > 3000) {
    return res.status(400).json({ ok: false, error: 'Your message is too long.' });
  }
  try {
    await transporter.sendMail({
      from: `"Portfolio contact" <${process.env.GMAIL_USER}>`,
      to: process.env.MAIL_TO || process.env.GMAIL_USER,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: `Portfolio message from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err.message);
    res.status(500).json({ ok: false, error: 'Could not send the message right now.' });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Mail API running on port ${port}`));
