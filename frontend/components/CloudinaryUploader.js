"use client";

import { useState, useRef, useEffect } from 'react';
import { Upload, X, CheckCircle, Loader, Image } from 'lucide-react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

/**
 * Reusable Cloudinary image uploader component.
 * Props:
 *   value       {string}   — current image URL (controlled)
 *   onChange    {fn}       — called with new URL string after upload
 *   folder      {string}   — Cloudinary folder, e.g. 'quikwink/blogs'
 *   label       {string}   — input label
 *   aspectHint  {string}   — e.g. '16:9', 'Square' — shown as hint
 */
export default function CloudinaryUploader({ value, onChange, folder = 'quikwink/general', label = 'Image', aspectHint }) {
  const [status, setStatus] = useState('idle'); // idle | uploading | done | error
  const [preview, setPreview] = useState(value || null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  // Sync internal preview and status when parent resets the value to empty
  useEffect(() => {
    setPreview(value || null);
    if (!value) {
      setStatus('idle');
      if (inputRef.current) inputRef.current.value = '';
    }
  }, [value]);

  const uploadFile = async (file) => {
    if (!file) return;
    setStatus('uploading');

    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);

    try {
      const res = await fetch(`${API}/api/upload`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        setPreview(data.data.url);
        onChange(data.data.url);
        setStatus('done');
      } else {
        console.error('Upload failed:', data.message);
        setStatus('error');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setStatus('error');
    }
  };

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const clearImage = () => {
    setPreview(null);
    onChange('');
    setStatus('idle');
    if (inputRef.current) inputRef.current.value = '';
  };

  const zone = {
    border: `2px dashed ${dragOver ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '12px',
    padding: '1.5rem',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
    background: dragOver ? 'rgba(168,85,247,0.06)' : 'rgba(255,255,255,0.02)',
    position: 'relative',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
        {aspectHint && <span style={{ marginLeft: '0.5rem', color: 'rgba(255,255,255,0.25)', fontWeight: 400, textTransform: 'none' }}>({aspectHint})</span>}
      </label>

      {/* Preview */}
      {preview && (
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '0.5rem' }}>
          <img src={preview} alt="Preview" style={{ maxHeight: '120px', maxWidth: '100%', borderRadius: '8px', objectFit: 'contain', border: '1px solid rgba(255,255,255,0.1)', background: '#111' }} />
          <button
            type="button"
            onClick={clearImage}
            style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        style={zone}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileInput}
        />

        {status === 'idle' && (
          <>
            <Upload size={24} color="rgba(255,255,255,0.3)" style={{ marginBottom: '0.5rem' }} />
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: 0 }}>
              Click or drag & drop to upload
            </p>
            <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', margin: '0.25rem 0 0' }}>
              PNG, JPG, WebP, SVG — max 5MB
            </p>
          </>
        )}

        {status === 'uploading' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <Loader size={24} color="var(--primary)" style={{ animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: 'var(--primary)', fontSize: '0.85rem', margin: 0 }}>Uploading to Cloudinary...</p>
          </div>
        )}

        {status === 'done' && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <CheckCircle size={18} color="#10b981" />
            <p style={{ color: '#10b981', fontSize: '0.85rem', margin: 0 }}>Upload successful! Click to replace.</p>
          </div>
        )}

        {status === 'error' && (
          <p style={{ color: '#ef4444', fontSize: '0.85rem', margin: 0 }}>Upload failed. Check console & credentials.</p>
        )}
      </div>

      {/* URL fallback input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Image size={14} color="rgba(255,255,255,0.2)" />
        <input
          type="url"
          placeholder="Or paste an image URL directly..."
          value={value || ''}
          onChange={(e) => { onChange(e.target.value); setPreview(e.target.value); setStatus('idle'); }}
          style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.5rem 0.75rem', color: '#fff', fontSize: '0.8rem', fontFamily: 'inherit', outline: 'none' }}
        />
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}
