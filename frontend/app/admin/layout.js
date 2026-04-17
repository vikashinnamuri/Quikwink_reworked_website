"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, FileText, MessageSquare, LogOut, Briefcase, Users, Layers } from 'lucide-react';
import '../globals.css';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      // Clear legacy token just in case
      localStorage.removeItem('adminToken');
      router.push('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (pathname === '/admin/login') {
    return children;
  }

  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
    { label: 'Blogs', href: '/admin/blogs', icon: <FileText size={20} /> },
    { label: 'Testimonials', href: '/admin/testimonials', icon: <MessageSquare size={20} /> },
    { label: 'Partners', href: '/admin/partners', icon: <Briefcase size={20} /> },
    { label: 'Clients', href: '/admin/clients', icon: <Users size={20} /> },
    { label: 'Tech Stack', href: '/admin/techs', icon: <Layers size={20} /> },
  ];

  return (
    <div className="admin-layout-wrapper" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--background)', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Dashboard Glows */}
      <div className="glow-blob glow-purple" style={{ top: '-10%', left: '-10%', width: '600px', height: '600px', zIndex: 0 }}></div>
      <div className="glow-blob glow-cyan" style={{ bottom: '-10%', right: '-5%', width: '500px', height: '500px', zIndex: 0 }}></div>
      
      {/* Sidebar */}
      <aside className="admin-sidebar" style={{ 
        width: '260px', 
        backgroundColor: 'rgba(10, 10, 10, 0.4)', 
        backdropFilter: 'blur(24px)', 
        WebkitBackdropFilter: 'blur(24px)', 
        borderRight: '1px solid var(--card-border)', 
        padding: '2.5rem 1.5rem', 
        display: 'flex', 
        flexDirection: 'column',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
          <img src="/icon-192.png" alt="Logo" style={{ width: '28px', height: '28px', borderRadius: '6px' }} />
          <h2 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700 }}>
            Quikwink <span style={{color: 'var(--primary)', fontWeight: 400}} className="italic-serif">Admin</span>
          </h2>
        </div>
        
        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {navItems.map((item) => (
              <li key={item.href} style={{ marginBottom: '0.5rem' }}>
                <Link 
                  href={item.href}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', 
                    borderRadius: '0.5rem', 
                    color: pathname === item.href ? '#fff' : 'var(--text-muted)',
                    backgroundColor: pathname === item.href ? 'rgba(168, 85, 247, 0.15)' : 'transparent',
                    border: pathname === item.href ? '1px solid rgba(168, 85, 247, 0.2)' : '1px solid transparent',
                    textDecoration: 'none',
                    fontWeight: pathname === item.href ? 600 : 400,
                    transition: 'all 0.2s ease-in-out'
                  }}
                  onMouseEnter={(e) => {
                     if(pathname !== item.href) {
                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
                        e.currentTarget.style.color = '#fff';
                     }
                  }}
                  onMouseLeave={(e) => {
                     if(pathname !== item.href) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--text-muted)';
                     }
                  }}
                >
                  <span style={{ color: pathname === item.href ? 'var(--primary)' : 'inherit' }}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button 
          onClick={handleLogout}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 1rem', 
            borderRadius: '0.5rem', color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.05)', 
            border: '1px solid rgba(239, 68, 68, 0.1)', cursor: 'pointer', textAlign: 'left', 
            marginTop: 'auto', fontWeight: 500, transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.05)'}
        >
          <LogOut size={20} />
          Secure Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main" style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto', position: 'relative', zIndex: 10 }}>
        {children}
      </main>
    </div>
  );
}
