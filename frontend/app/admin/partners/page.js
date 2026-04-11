"use client";

import { useEffect, useState } from 'react';
import CloudinaryUploader from '../../../components/CloudinaryUploader';

export default function AdminPartners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ name: '', logoUrl: '', websiteUrl: '', isVisible: true });

  const fetchPartners = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) setPartners(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPartners(); }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const resetForm = () => {
    setFormData({ name: '', logoUrl: '', websiteUrl: '', isVisible: true });
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (item) => {
    setFormData({ name: item.name, logoUrl: item.logoUrl || '', websiteUrl: item.websiteUrl || '', isVisible: item.isVisible });
    setCurrentId(item._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this partner?')) return;
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id })
      });
      fetchPartners();
    } catch (error) { console.error(error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing
         ? `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/update`
         : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/create`;
      const payload = isEditing ? { ...formData, id: currentId } : formData;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) { resetForm(); fetchPartners(); } else { alert(data.message); }
    } catch (error) { console.error(error); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Manage Partners</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '2rem' }}>
        <div className="glass-card" style={{ alignSelf: 'start', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>{isEditing ? 'Edit' : 'Add New'} Partner</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Partner Name</label>
              <input type="text" className="form-input" name="name" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Website URL</label>
              <input type="url" className="form-input" name="websiteUrl" value={formData.websiteUrl} onChange={handleInputChange} placeholder="https://partner.com" />
            </div>
            <CloudinaryUploader
              label="Partner Logo"
              folder="quikwink/partners"
              value={formData.logoUrl}
              onChange={(url) => setFormData(prev => ({ ...prev, logoUrl: url }))}
              aspectHint="PNG/SVG preferred"
            />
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
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>Active Partnerships</h2>
          {loading ? <p>Loading...</p> : (
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--card-border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Partner</th>
                  <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Logo</th>
                  <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Website</th>
                  <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Status</th>
                  <th style={{ padding: '1rem 0.5rem', textAlign: 'right', fontWeight: 500 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {partners.map(item => (
                  <tr key={item._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <div style={{ fontWeight: 500, color: '#fff' }}>{item.name}</div>
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      {item.logoUrl
                        ? <img src={item.logoUrl} alt={item.name} style={{ height: '32px', maxWidth: '80px', objectFit: 'contain', filter: 'grayscale(100%) brightness(1.2)' }} />
                        : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>No logo</span>}
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      {item.websiteUrl
                        ? <a href={item.websiteUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--secondary)', fontSize: '0.8rem', textDecoration: 'none' }}>Visit ↗</a>
                        : <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>}
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, backgroundColor: item.isVisible ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: item.isVisible ? '#10b981' : '#ef4444' }}>
                        {item.isVisible ? 'Visible' : 'Hidden'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                      <button onClick={() => handleEdit(item)} style={{ color: 'var(--secondary)', marginRight: '1rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Edit</button>
                      <button onClick={() => handleDelete(item._id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
