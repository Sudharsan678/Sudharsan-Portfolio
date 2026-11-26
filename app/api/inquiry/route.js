import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const TYPES = ['HR / Recruitment', 'Client / Project Inquiry'];
const clean = (s) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }

  if (body.website) return Response.json({ ok: true }); // bot trap

  const name = clean(body.name).slice(0, 100);
  const email = clean(body.email).slice(0, 150);
  const type = clean(body.type);
  const message = String(body.message ?? '').trim().slice(0, 3000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !TYPES.includes(type) || message.length < 10) {
    return Response.json({ error: 'Please fill every field correctly.' }, { status: 400 });
  }
  const { GMAIL_USER, GMAIL_APP_PASSWORD, INQUIRY_TO_EMAIL } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return Response.json({ error: 'Mail server is not configured.' }, { status: 500 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });
    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${GMAIL_USER}>`,
      to: INQUIRY_TO_EMAIL || GMAIL_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[${type}] New inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nType: ${type}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Type:</b> ${esc(type)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err);
    return Response.json({ error: 'Could not send right now. Please email me directly.' }, { status: 500 });
  }
}
