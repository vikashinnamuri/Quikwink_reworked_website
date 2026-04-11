"use client";

import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function ContactForm() {
  const [formData, setFormData] = useState({ from_name: '', reply_to: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  useEffect(() => {
    if (PUBLIC_KEY) emailjs.init(PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error('EmailJS credentials missing from .env.local');
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: formData.from_name,
        reply_to:  formData.reply_to,
        phone:     formData.phone,
        message:   formData.message,
      }, PUBLIC_KEY);
      console.log('EmailJS OK:', result.status, result.text);
      setStatus('success');
      setFormData({ from_name: '', reply_to: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      // Expose actual EmailJS rejection details
      console.error('EmailJS failed — status:', err?.status, '| text:', err?.text, '| full:', JSON.stringify(err));
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1.1rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  };

  const isLoading = status === 'loading';

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Row 1: Name + Phone */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={labelStyle} htmlFor="from_name">Full Name</label>
          <input
            id="from_name"
            name="from_name"
            value={formData.from_name}
            onChange={handleChange}
            required
            placeholder="Enter Your Name"
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
          />
        </div>
        <div>
          <label style={labelStyle} htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your Number"
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
          />
        </div>
      </div>

      {/* Row 2: Email */}
      <div>
        <label style={labelStyle} htmlFor="reply_to">Email Address</label>
        <input
          id="reply_to"
          name="reply_to"
          type="email"
          value={formData.reply_to}
          onChange={handleChange}
          required
          placeholder="Enter Your Email"
          style={inputStyle}
          onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
          onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
        />
      </div>

      {/* Row 3: Message */}
      <div>
        <label style={labelStyle} htmlFor="message">
          Message{' '}
          <span style={{ color: 'rgba(255,255,255,0.25)', textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>
            ({formData.message.length}/1000)
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          maxLength={1000}
          rows={5}
          placeholder="Tell us about your project, goals, and timeline..."
          style={{ ...inputStyle, resize: 'vertical', minHeight: '130px', lineHeight: 1.6 }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
          onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; }}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || status === 'success'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          padding: '0.9rem 2rem',
          background: status === 'success'
            ? 'linear-gradient(135deg, #10b981, #059669)'
            : 'linear-gradient(135deg, var(--primary), var(--secondary))',
          border: 'none',
          borderRadius: '12px',
          color: '#fff',
          fontWeight: 600,
          fontSize: '1rem',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          opacity: isLoading ? 0.75 : 1,
          transition: 'all 0.3s ease',
          fontFamily: 'inherit',
        }}
        onMouseEnter={(e) => { if (!isLoading && status !== 'success') e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        {status === 'idle'    && <><Send size={17} /> Send Message</>}
        {status === 'loading' && <><Loader size={17} style={{ animation: 'spin 0.8s linear infinite' }} /> Sending...</>}
        {status === 'success' && <><CheckCircle size={17} /> Message Sent!</>}
        {status === 'error'   && <><Send size={17} /> Try Again</>}
      </button>

      {/* Status banners */}
      {status === 'success' && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '1rem 1.25rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '12px', color: '#10b981' }}>
          <CheckCircle size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
            Message delivered! We typically respond within <strong>24 hours</strong>.
          </span>
        </div>
      )}
      {status === 'error' && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '1rem 1.25rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '12px', color: '#ef4444' }}>
          <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
            Could not send. Please email us at <strong>hello@quikwink.com</strong>
          </span>
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </form>
  );
}
