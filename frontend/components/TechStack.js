"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function TechStack() {
  const [techs, setTechs] = useState([]);
  const [activeTech, setActiveTech] = useState(null);

  useEffect(() => {
    const fetchTechs = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/tech/list`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await res.json();
        if (data.success && data.data) {
          setTechs(data.data.filter(t => t.isVisible));
        }
      } catch (err) {
        console.error("Failed to fetch tech stack:", err);
      }
    };
    fetchTechs();
  }, []);

  if (!techs || techs.length === 0) return null;

  // Split into two sub-arrays for two rows display, or let flex-wrap handle it naturally.
  // Using generic flex-wrap to make it dynamic and responsive.

  const renderTechCard = (tech) => {
    const isActive = activeTech === tech.name;
    
    // Invert to white logo for visibility if requested and when active
    const activeFilter = tech.invertDark 
        ? 'brightness(0) invert(1)' 
        : 'none';
        
    const inactiveFilter = 'grayscale(100%) opacity(0.3) brightness(0.8)';

    return (
      <div 
        key={tech._id || tech.name}
        onMouseEnter={() => setActiveTech(tech.name)}
        onMouseLeave={() => setActiveTech(null)}
        style={{
          width: '120px',
          height: '120px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          borderRadius: '16px',
          backgroundColor: isActive ? 'rgba(34, 211, 238, 0.05)' : 'rgba(255, 255, 255, 0.02)',
          border: isActive ? '1px solid rgba(34, 211, 238, 0.4)' : '1px solid rgba(255, 255, 255, 0.03)',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          transform: isActive ? 'translateY(-2px)' : 'none',
          boxShadow: isActive ? '0 8px 24px rgba(34, 211, 238, 0.1)' : 'none'
        }}
      >
        <img 
          src={tech.logoUrl} 
          alt={tech.name} 
          style={{
            height: '44px',
            maxWidth: '56px',
            objectFit: 'contain',
            filter: isActive ? activeFilter : inactiveFilter,
            transition: 'all 0.3s ease'
          }}
        />
        <span style={{ 
          fontSize: '0.85rem', 
          color: isActive ? '#fff' : 'var(--text-muted)',
          fontWeight: isActive ? 600 : 400,
          transition: 'all 0.3s ease',
          textAlign: 'center'
        }}>
          {tech.name}
        </span>
      </div>
    );
  };

  return (
    <section className="section" style={{ paddingBottom: '4rem', paddingTop: '4rem', backgroundColor: '#050505', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 5 }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 500 }}>
          Cutting-edge tools and frameworks we use to build exceptional solutions
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
          {techs.map(renderTechCard)}
        </div>
      </div>
    </section>
  );
}
