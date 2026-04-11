"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setBlogs(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <main style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* Dynamic Background Glows */}
      <div className="glow-blob glow-purple" style={{ top: '-5%', left: '0%', width: '500px', height: '500px', opacity: 0.5 }}></div>
      <div className="glow-blob glow-cyan" style={{ top: '30%', right: '-10%', width: '600px', height: '600px', opacity: 0.4 }}></div>
      
      <Header />

      <section className="section" style={{ minHeight: '100vh', paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem', position: 'relative', zIndex: 10 }}>
            <span style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--primary)', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
              Knowledge Base
            </span>
            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Agency <span className="gradient-text">Insights</span> & News
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
              Deep dives and technical perspectives on Web Development, Systems Architecture, and bleeding-edge Automation capabilities.
            </p>
          </div>

          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', margin: '4rem 0' }}>
               <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
               <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
             </div>
          ) : blogs.length === 0 ? (
             <div style={{ textAlign: 'center', padding: '4rem', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem', border: '1px dashed rgba(255,255,255,0.1)' }}>
               <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Publications Found</h3>
               <p style={{ color: 'var(--text-muted)' }}>Stay tuned, our engineering team is writing new content!</p>
             </div>
          ) : (
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '2.5rem', position: 'relative', zIndex: 10 }}>
               {blogs.map(blog => (
                 <Link href={`/blog/${blog.slug}`} key={blog._id} style={{ display: 'block', textDecoration: 'none', perspective: '1000px' }}>
                   <div className="glass-card" style={{ 
                     height: '100%', 
                     display: 'flex', 
                     flexDirection: 'column',
                     padding: '0', 
                     overflow: 'hidden',
                     borderRadius: '1.25rem',
                     border: '1px solid rgba(255,255,255,0.05)',
                     background: 'linear-gradient(145deg, rgba(30,30,30,0.4) 0%, rgba(15,15,15,0.8) 100%)',
                     transition: 'all 0.3s ease',
                     transform: 'translateY(0)',
                     boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)',
                   }}
                   onMouseEnter={(e) => {
                     e.currentTarget.style.transform = 'translateY(-8px)';
                     e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.4)';
                     e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(168, 85, 247, 0.15)';
                   }}
                   onMouseLeave={(e) => {
                     e.currentTarget.style.transform = 'translateY(0)';
                     e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                     e.currentTarget.style.boxShadow = '0 10px 40px -10px rgba(0,0,0,0.5)';
                   }}>
                     
                     <div style={{ width: '100%', height: '240px', backgroundColor: '#111', position: 'relative', overflow: 'hidden' }}>
                       {blog.coverImage ? (
                         <img src={blog.coverImage} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'} 
                            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'} />
                       ) : (
                         <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)' }}>
                           <span style={{ color: 'rgba(255,255,255,0.1)', fontSize: '4rem', fontWeight: 900 }}>QW</span>
                         </div>
                       )}
                       <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', padding: '0.4rem 0.8rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                         <Calendar size={12} color="#ccc" />
                         <span style={{ color: '#ccc', fontSize: '0.75rem', fontWeight: 500 }}>{blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Unknown'}</span>
                       </div>
                     </div>

                     <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                       {blog.tags && blog.tags.length > 0 && (
                         <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                           {blog.tags.map(tag => (
                             <span key={tag} style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', border: '1px solid rgba(37, 99, 235, 0.2)', color: 'var(--primary)', padding: '0.3rem 0.75rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                               {tag}
                             </span>
                           ))}
                         </div>
                       )}
                       
                       <h3 style={{ marginBottom: '1rem', color: '#fff', fontSize: '1.4rem', fontWeight: 700, lineHeight: 1.3 }}>{blog.title}</h3>
                       <p style={{ fontSize: '0.95rem', color: '#9ca3af', marginBottom: '2rem', lineHeight: 1.6, flexGrow: 1 }}>
                         {blog.excerpt || 'Read this in-depth article to uncover the full strategic breakdown inside.'}
                       </p>
                       
                       <div style={{ display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600, fontSize: '0.9rem', marginTop: 'auto' }}>
                         <span style={{ borderBottom: '1px solid transparent', transition: 'border-color 0.2s' }} onMouseEnter={(e)=>e.target.style.borderColor='#fff'} onMouseLeave={(e)=>e.target.style.borderColor='transparent'}>Read Full Discussion</span>
                         <ArrowRight size={16} style={{ marginLeft: '0.5rem', color: 'var(--primary)' }} />
                       </div>
                     </div>
                   </div>
                 </Link>
               ))}
             </div>
          )}
        </div>
      </section>
    </main>
  );
}
