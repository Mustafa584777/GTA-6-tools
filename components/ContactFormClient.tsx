'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const TOPICS = [
  'General Inquiry',
  'Bug Report / Fix',
  'New Tool Suggestion',
  'Privacy / Data Request',
  'Copyright / Disclaimer Notice',
];

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (name.trim().length < 2) {
      setStatus('error');
      setErrorText('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      setErrorText('Please enter a valid reply email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setErrorText('Please write at least 10 characters in your message.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrorText(data.error || 'Could not send message. Please try again.');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText('Network error while sending message. Please try again.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-zinc-200 dark:border-[#27272A] bg-white dark:bg-[#18181B] p-6 sm:p-8 space-y-5"
      noValidate
    >
      {/* Hidden honeypot input */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-pink-500"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Your Email (for reply)
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-pink-500"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-pink-500"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which tool needs a fix, feature idea, or question..."
          className="w-full p-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-pink-500 resize-y"
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-400"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Message received! Our team will review it and reply to the email address you provided.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 hover:opacity-95 disabled:opacity-60 transition-opacity"
      >
        <Send className="w-4 h-4" />
        <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
