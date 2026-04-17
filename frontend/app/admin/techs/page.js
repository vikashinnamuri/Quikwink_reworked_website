"use client";

import { useEffect, useState } from 'react';
import CloudinaryUploader from '../../../components/CloudinaryUploader';

export default function AdminTech() {
  const [techs, setTechs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ name: '', logoUrl: '', invertDark: false, isVisible: true });

  const fetchTechs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/tech/list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) setTechs(data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTechs(); }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const resetForm = () => {
    setFormData({ name: '', logoUrl: '', invertDark: false, isVisible: true });
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (item) => {
    setFormData({ name: item.name, logoUrl: item.logoUrl || '', invertDark: item.invertDark || false, isVisible: item.isVisible });
    setCurrentId(item._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this technology?')) return;
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/tech/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id })
      });
      fetchTechs();
    } catch (error) { console.error(error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing
        ? `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/tech/update`
        : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/tech/create`;
      const payload = isEditing ? { ...formData, id: currentId } : formData;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) { resetForm(); fetchTechs(); } else { alert(data.message); }
    } catch (error) { console.error(error); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Technology Stack</h1>

      <div className="grid-2" style={{ gap: '2rem' }}>
        <div className="glass-card" style={{ alignSelf: 'start', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>{isEditing ? 'Edit' : 'Add New'} Tech</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Technology Name</label>
              <input type="text" className="form-input" name="name" value={formData.name} onChange={handleInputChange} required placeholder="e.g. React, Numpy" />
            </div>
            <CloudinaryUploader
              label="Tech Logo"
              folder="quikwink/tech"
              value={formData.logoUrl}
              onChange={(url) => setFormData(prev => ({ ...prev, logoUrl: url }))}
              aspectHint="Transparent PNG/SVG only (square)"
            />
            <div className="form-group" style={{ marginBottom: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" id="invertDark" name="invertDark" checked={formData.invertDark} onChange={handleInputChange} />
              <label htmlFor="invertDark" style={{ color: '#ccc', cursor: 'pointer', fontSize: '0.9rem' }}>Invert color on hover <strong style={{color: '#ef4444'}}>(ONLY for pure black logos — breaks colored ones)</strong></label>
            </div>
            <div className="form-group" style={{ marginBottom: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" id="isVisible" name="isVisible" checked={formData.isVisible} onChange={handleInputChange} />
              <label htmlFor="isVisible" style={{ color: '#ccc', cursor: 'pointer' }}>Visible on site</label>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{isEditing ? 'Update' : 'Create'}</button>
              {isEditing && <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>All Technologies</h2>
          {loading ? <p>Loading...</p> : (
            <div className="table-responsive">
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--card-border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Technology</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Logo</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Invert?</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Status</th>
                    <th style={{ padding: '1rem 0.5rem', textAlign: 'right', fontWeight: 500 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {techs.map(item => (
                    <tr key={item._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        <div style={{ fontWeight: 500, color: '#fff', minWidth: '100px' }}>{item.name}</div>
                      </td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        {item.logoUrl
                          ? <img src={item.logoUrl} alt={item.name} style={{ height: '32px', maxWidth: '80px', objectFit: 'contain' }} />
                          : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>No logo</span>}
                      </td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', color: item.invertDark ? '#10b981' : 'var(--text-muted)' }}>
                          {item.invertDark ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, backgroundColor: item.isVisible ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: item.isVisible ? '#10b981' : '#ef4444', minWidth: '60px', display: 'inline-block', textAlign: 'center' }}>
                          {item.isVisible ? 'Visible' : 'Hidden'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 0.5rem', textAlign: 'right', minWidth: '140px' }}>
                        <button onClick={() => handleEdit(item)} style={{ color: 'var(--secondary)', marginRight: '1rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Edit</button>
                        <button onClick={() => handleDelete(item._id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
