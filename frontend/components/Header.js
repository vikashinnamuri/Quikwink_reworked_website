"use client";

import Link from 'next/link';

export default function Header() {
  return (
    <nav style={{ 
      padding: '1rem 0', 
      position: 'fixed', 
      top: 0, left: 0, right: 0, 
      zIndex: 100, 
      background: 'linear-gradient(to bottom, rgba(3,3,3,0.8), rgba(3,3,3,0.1))', 
      backdropFilter: 'blur(20px)', 
      WebkitBackdropFilter: 'blur(20px)', 
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.8rem', fontWeight: 700 }}>
          <div style={{ width: '48px', height: '48px', overflow: 'hidden', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/icon-192.png" alt="Quikwink Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div><span style={{ color: 'var(--secondary)' }}>QUIK</span>WINK</div>
        </Link>
        <div style={{ display: 'flex', gap: '2.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '1.05rem', alignItems: 'center' }}>
          <Link href="/#services" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Capabilities</Link>
          <Link href="/#engineering" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Engineering</Link>
          <Link href="/#testimonials" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Testimonials</Link>
          <Link href="/blog" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Blog</Link>
        </div>
        <Link href="/#contact" className="btn btn-primary" style={{ padding: '0.7rem 1.6rem', fontSize: '1rem', fontWeight: 600, textDecoration: 'none' }}>
          Get Started
        </Link>
      </div>
    </nav>
  );
}
