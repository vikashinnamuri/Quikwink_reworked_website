"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ blogs: 0, testimonials: 0, partners: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = { 
          'Content-Type': 'application/json' 
        };
        const fetchOpts = { method: 'POST', headers, credentials: 'include' };
        
        const [blogsRes, testmRes, partnersRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/list`, fetchOpts),
          fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/list`, fetchOpts),
          fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/list`, fetchOpts)
        ]);

        const blogsData = await blogsRes.json();
        const testmData = await testmRes.json();
        const partnersData = await partnersRes.json();

        setStats({
          blogs: blogsData.data?.length || 0,
          testimonials: testmData.data?.length || 0,
          partners: partnersData.data?.length || 0
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Dashboard Overview</h1>
      
      {loading ? (
        <p>Loading stats...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          
          <div className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 500, fontSize: '1.1rem' }}>Total Blogs</h3>
            <p style={{ fontSize: '4rem', fontWeight: '700', color: '#fff', margin: '0 0 1.5rem 0', fontFamily: 'var(--font-inter)' }}>{stats.blogs}</p>
            <Link href="/admin/blogs" className="btn btn-outline" style={{ display: 'inline-block', width: '100%' }}>
              Manage Blogs &rarr;
            </Link>
          </div>

          <div className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 500, fontSize: '1.1rem' }}>Client Testimonials</h3>
            <p style={{ fontSize: '4rem', fontWeight: '700', color: '#fff', margin: '0 0 1.5rem 0', fontFamily: 'var(--font-inter)' }}>{stats.testimonials}</p>
            <Link href="/admin/testimonials" className="btn btn-outline" style={{ display: 'inline-block', width: '100%' }}>
              Manage Testimonials &rarr;
            </Link>
          </div>

          <div className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 500, fontSize: '1.1rem' }}>Active Partners</h3>
            <p style={{ fontSize: '4rem', fontWeight: '700', color: '#fff', margin: '0 0 1.5rem 0', fontFamily: 'var(--font-inter)' }}>{stats.partners}</p>
            <Link href="/admin/partners" className="btn btn-outline" style={{ display: 'inline-block', width: '100%' }}>
              Manage Partners &rarr;
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}
