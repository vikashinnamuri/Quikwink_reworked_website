"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

export default function LiveApiChart() {
    // 8 random heights simulating data volume over time
    const [bars, setBars] = useState([30, 45, 35, 60, 40, 65, 75, 45]);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setBars(prev => {
                const next = [...prev];
                // Shift array left and generate new bar on right, simulating live ticker feed
                next.shift();
                next.push(Math.floor(Math.random() * 65) + 20); // Range 20% to 85%
                return next;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ backgroundColor: '#101014', padding: '3rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.02)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            
            {/* Top Chart Card */}
            <div style={{ backgroundColor: '#09090b', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--card-border)', marginBottom: '1.5rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500, fontFamily: 'monospace' }}>API Analytics</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ width: 6, height: 6, backgroundColor: '#10b981', borderRadius: '50%' }} />
                        <span style={{ color: '#10b981', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.5px' }}>LIVE</span>
                    </div>
                </div>

                <div style={{ display: 'flex', height: '120px', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px', marginBottom: '1rem' }}>
                    {bars.map((height, i) => (
                        <motion.div 
                            key={`bar-${i}`}
                            layout
                            initial={{ height: `${height}%` }}
                            animate={{ height: `${height}%` }}
                            transition={{ type: 'spring', bounce: 0, duration: 0.8 }}
                            style={{
                                flex: 1,
                                background: 'linear-gradient(to top, rgba(168, 85, 247, 0.15), rgba(168, 85, 247, 0.85))',
                                borderRadius: '4px 4px 0 0',
                                width: '100%'
                            }}
                        />
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.7rem', fontFamily: 'monospace' }}>
                    <span>12:00</span>
                    <span>12:30</span>
                    <span>13:00</span>
                </div>
            </div>

            {/* Bottom KPI Card */}
            <div style={{ backgroundColor: '#09090b', borderRadius: '16px', padding: '1.5rem 2rem', border: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <TrendingUp size={20} color="#3b82f6" />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '4px', letterSpacing: '0.5px', fontFamily: 'var(--font-inter)' }}>2.4M</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>Tokens Processed / hr</p>
                </div>
            </div>

        </div>
    );
}
