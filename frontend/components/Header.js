"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  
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
        {/* Desktop Navigation Links */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '2.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '1.05rem', alignItems: 'center' }}>
          <Link href="/#services" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Capabilities</Link>
          <Link href="/#engineering" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Engineering</Link>
          <Link href="/#testimonials" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Testimonials</Link>
          <Link href="/blog" style={{ transition: 'color 0.2s', textDecoration: 'none', color: 'inherit' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Blog</Link>
        </div>
        
        {/* Desktop CTA */}
        <Link href="/#contact" className="btn btn-primary desktop-nav" style={{ padding: '0.7rem 1.6rem', fontSize: '1rem', fontWeight: 600, textDecoration: 'none' }}>
          Get Started
        </Link>
        
        {/* Mobile Hamburger Icon */}
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} style={{ color: '#fff', alignItems: 'center' }}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="mobile-nav-panel" style={{ display: 'flex', gap: '1.5rem', fontSize: '1.2rem', fontWeight: 500 }}>
          <Link href="/#services" onClick={() => setIsOpen(false)}>Capabilities</Link>
          <Link href="/#engineering" onClick={() => setIsOpen(false)}>Engineering</Link>
          <Link href="/#testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link>
          <Link href="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link href="/#contact" className="btn btn-primary" onClick={() => setIsOpen(false)} style={{ marginTop: '1rem', textAlign: 'center' }}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}
