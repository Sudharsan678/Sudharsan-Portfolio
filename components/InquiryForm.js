'use client';
import { useState } from 'react';

const TYPES = ['HR / Recruitment', 'Client / Project Inquiry'];

export default function InquiryForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    setStatus('sending'); setError('');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      form.reset(); setStatus('sent');
    } catch (err) {
      setError(err.message); setStatus('error');
    }
  }

  return (
    <form className="inq-form" onSubmit={onSubmit} noValidate={false}>
      <label>Name
        <input name="name" type="text" placeholder="Your name" required maxLength={100} />
      </label>
      <label>Email
        <input name="email" type="email" placeholder="your@gmail.com" required maxLength={150} />
      </label>
      <label>Inquiry type
        <select name="type" required defaultValue="">
          <option value="" disabled>Select one…</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Message
        <textarea name="message" rows={5} placeholder="How can I help?" required minLength={10} maxLength={3000} />
      </label>
      {/* honeypot: real users never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send inquiry'}
      </button>
      <p className={`inq-status ${status}`} role="status" aria-live="polite">
        {status === 'sent' && "Thanks — your message is in my inbox. I'll reply soon."}
        {status === 'error' && error}
      </p>
    </form>
  );
}
