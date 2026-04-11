"use client";
import { useState, useEffect } from 'react';
import { Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LiveApiStats() {
    const [stats, setStats] = useState({
        latency: 41,
        tokens: 1402,
        status: "200 OK"
    });

    useEffect(() => {
        // Simulate dynamic API logs changing every 2-3 seconds to feel incredibly active
        const interval = setInterval(() => {
            setStats({
                latency: Math.floor(Math.random() * (78 - 32 + 1)) + 32, // Random latency between 32ms - 78ms
                tokens: Math.floor(Math.random() * (2400 - 800 + 1)) + 800, // Random tokens between 800 - 2400
                status: Math.random() > 0.9 ? "201 CREATED" : "200 OK" // Occasionally flash a 201 
            });
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass-card" style={{ padding: '0', position: 'relative', overflow: 'hidden' }}>
           {/* Simulate a subtle background terminal flash every time the data visually updates */}
           <motion.div 
               key={stats.tokens}
               initial={{ opacity: 0.15, backgroundColor: 'rgba(34, 211, 238, 0.1)' }}
               animate={{ opacity: 0, backgroundColor: 'transparent' }}
               transition={{ duration: 1.2 }}
               style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
           />

           <div style={{ position: 'absolute', top: 20, right: 20, display: 'flex', gap: '0.5rem', alignItems: 'center', zIndex: 1 }}>
              <motion.div 
                 animate={{ opacity: [1, 0.2, 1] }} 
                 transition={{ repeat: Infinity, duration: 1.5 }} 
                 className="status-dot"
              /> 
              <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600, letterSpacing: '0.5px' }}>LIVE API STATS</span>
           </div>
           
           <div style={{ padding: '3rem 2rem', borderBottom: '1px solid var(--card-border)', position: 'relative', zIndex: 1 }}>
             <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>/v1/agent/execute_task</p>
             <h1 style={{ fontFamily: 'monospace', fontWeight: 300, color: '#fff' }}>{stats.status}</h1>
           </div>
           
           <div style={{ padding: '2rem', backgroundColor: '#030303', position: 'relative', zIndex: 1 }}>
             <p style={{ fontFamily: 'monospace', color: 'var(--primary)', fontSize: '0.9rem', lineHeight: 2 }}>
                <Code2 size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                <span style={{ color: '#eab308' }}>"latency":</span> "{stats.latency}ms",<br/>
                <span style={{ color: '#eab308' }}>"tokens_used":</span> {stats.tokens},<br/>
                <span style={{ color: '#eab308' }}>"model":</span> "gpt-4-turbo"
             </p>
           </div>
        </div>
    );
}
