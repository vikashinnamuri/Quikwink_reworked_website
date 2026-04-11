"use client";

import { useEffect, useState } from 'react';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ clientName: '', company: '', message: '', rating: 5, isVisible: true });

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/list`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) setTestimonials(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const resetForm = () => {
    setFormData({ clientName: '', company: '', message: '', rating: 5, isVisible: true });
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (item) => {
    setFormData({
      clientName: item.clientName, company: item.company, message: item.message, rating: item.rating, isVisible: item.isVisible
    });
    setCurrentId(item._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete testimonial?')) return;
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id })
      });
      fetchTestimonials();
    } catch (error) {
       console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing 
         ? `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/update`
         : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/create`;
         
      const payload = isEditing ? { ...formData, id: currentId } : formData;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        resetForm();
        fetchTestimonials();
      } else {
        alert(data.message);
      }
    } catch (error) {
       console.error(error);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Manage Testimonials</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '2rem' }}>
        <div className="glass-card" style={{ alignSelf: 'start', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>{isEditing ? 'Edit' : 'Add New'} Testimonial</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Client Name</label>
              <input type="text" className="form-input" name="clientName" value={formData.clientName} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Company / Role</label>
              <input type="text" className="form-input" name="company" value={formData.company} onChange={handleInputChange} />
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Message</label>
              <textarea className="form-textarea" name="message" value={formData.message} onChange={handleInputChange} rows="4" required></textarea>
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Rating (1-5)</label>
              <input type="number" className="form-input" name="rating" min="1" max="5" value={formData.rating} onChange={handleInputChange} />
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
           <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>Client Reviews</h2>
           {loading ? <p>Loading...</p> : (
             <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc' }}>
               <thead>
                 <tr style={{ borderBottom: '1px solid var(--card-border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                   <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Client</th>
                   <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Rating</th>
                   <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Status</th>
                   <th style={{ padding: '1rem 0.5rem', textAlign: 'right', fontWeight: 500 }}>Actions</th>
                 </tr>
               </thead>
               <tbody>
                 {testimonials.map(item => (
                   <tr key={item._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                     <td style={{ padding: '1rem 0.5rem' }}>
                        <div style={{ fontWeight: 500, color: '#fff' }}>{item.clientName}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.company}</div>
                     </td>
                     <td style={{ padding: '1rem 0.5rem', color: 'var(--primary)' }}>{'★'.repeat(item.rating)}{'☆'.repeat(5-item.rating)}</td>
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
