"use client";

import { useEffect, useState } from 'react';
import CloudinaryUploader from '../../../components/CloudinaryUploader';

// Custom Zero-Dependency Rich Text Editor for React 19 compat
const NativeEditor = ({ value, onChange }) => {
  const handleCommand = (e, cmd) => {
    e.preventDefault();
    document.execCommand(cmd, false, null);
  };
  
  return (
    <div style={{ border: '1px solid var(--card-border)', borderRadius: '4px', overflow: 'hidden', backgroundColor: '#1a1a1a' }}>
      <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem', backgroundColor: '#222', borderBottom: '1px solid var(--card-border)' }}>
        <button onMouseDown={(e) => handleCommand(e, 'bold')} style={{ background: '#333', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>B</button>
        <button onMouseDown={(e) => handleCommand(e, 'italic')} style={{ background: '#333', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontStyle: 'italic' }}>I</button>
        <button onMouseDown={(e) => handleCommand(e, 'underline')} style={{ background: '#333', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', textDecoration: 'underline' }}>U</button>
        <button onMouseDown={(e) => handleCommand(e, 'formatBlock', 'H2')} style={{ background: '#333', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>H2</button>
        <button onMouseDown={(e) => handleCommand(e, 'formatBlock', 'H3')} style={{ background: '#333', color: '#fff', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>H3</button>
      </div>
      <div 
        contentEditable
        dangerouslySetInnerHTML={{ __html: value || '' }}
        onBlur={(e) => onChange(e.currentTarget.innerHTML)}
        style={{ minHeight: '300px', padding: '1rem', color: '#fff', outline: 'none' }}
      />
    </div>
  );
};

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [currentBlogId, setCurrentBlogId] = useState(null);
  const [formData, setFormData] = useState({ title: '', slug: '', content: '', excerpt: '', coverImage: '', isPublished: false });

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/list`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    // Auto-formatting kebab-case safely for SEO routing standardizations
    const processVal = name === 'slug' ? value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : value;
    
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : processVal
    });
  };

  const resetForm = () => {
    setFormData({ title: '', slug: '', content: '', excerpt: '', coverImage: '', isPublished: false });
    setIsEditing(false);
    setCurrentBlogId(null);
  };

  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      slug: blog.slug,
      content: blog.content,
      excerpt: blog.excerpt,
      coverImage: blog.coverImage || '',
      isPublished: blog.isPublished
    });
    setCurrentBlogId(blog._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this blog?')) return;
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/delete`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ id })
      });
      fetchBlogs();
    } catch (error) {
      console.error('Delete failed', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing 
         ? `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/update`
         : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/create`;
         
      const payload = isEditing ? { ...formData, id: currentBlogId } : formData;

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (data.success) {
        resetForm();
        fetchBlogs();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Submit failed', error);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Manage Blogs</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Form Card */}
        <div className="glass-card" style={{ alignSelf: 'start', padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>{isEditing ? 'Edit Blog' : 'Create New Blog'}</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Title</label>
              <input type="text" className="form-input" name="title" value={formData.title} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Slug</label>
              <input type="text" className="form-input" name="slug" value={formData.slug} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Excerpt</label>
              <input type="text" className="form-input" name="excerpt" value={formData.excerpt} onChange={handleInputChange} />
            </div>
            <CloudinaryUploader
              label="Cover Image"
              folder="quikwink/blogs"
              value={formData.coverImage}
              onChange={(url) => setFormData(prev => ({ ...prev, coverImage: url }))}
              aspectHint="16:9 recommended"
            />
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label" style={{ color: '#ccc' }}>Content</label>
              <NativeEditor 
                value={formData.content} 
                onChange={(val) => setFormData(prev => ({ ...prev, content: val }))} 
              />
            </div>
            <div className="form-group" style={{ marginBottom: '0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" id="isPublished" name="isPublished" checked={formData.isPublished} onChange={handleInputChange} />
              <label htmlFor="isPublished" style={{ color: '#ccc', cursor: 'pointer' }}>Publish immediately</label>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{isEditing ? 'Update' : 'Create'}</button>
              {isEditing && <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
        </div>

        {/* List Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
           <h2 style={{ marginBottom: '1.5rem', color: '#fff', fontSize: '1.25rem' }}>Blog Posts</h2>
           {loading ? <p>Loading...</p> : (
             <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccc' }}>
               <thead>
                 <tr style={{ borderBottom: '1px solid var(--card-border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                   <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Title</th>
                   <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Status</th>
                   <th style={{ padding: '1rem 0.5rem', textAlign: 'right', fontWeight: 500 }}>Actions</th>
                 </tr>
               </thead>
               <tbody>
                 {blogs.map(blog => (
                   <tr key={blog._id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                     <td style={{ padding: '1rem 0.5rem', fontWeight: 500, color: '#fff' }}>{blog.title}</td>
                     <td style={{ padding: '1rem 0.5rem' }}>
                       <span style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, backgroundColor: blog.isPublished ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: blog.isPublished ? '#10b981' : '#ef4444' }}>
                         {blog.isPublished ? 'Published' : 'Draft'}
                       </span>
                     </td>
                     <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                       <button onClick={() => handleEdit(blog)} style={{ color: 'var(--secondary)', marginRight: '1rem', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Edit</button>
                       <button onClick={() => handleDelete(blog._id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.9rem' }}>Delete</button>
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
