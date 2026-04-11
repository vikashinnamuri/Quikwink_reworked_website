"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';

const techs1 = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg', invertDark: true },
  { name: 'Vue.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Nest.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
  { name: 'Swift', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg' },
  { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg' },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
];

const techs2 = [
  { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', invertDark: true },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg' },
  { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg' }
];

export default function TechStack() {
  const [activeTech, setActiveTech] = useState(null);

  const renderTechCard = (tech) => {
    const isActive = activeTech === tech.name;
    
    // For logos that are pure black by default in devicons, we slightly invert them to be visible on dark mode when active
    const activeFilter = tech.invertDark 
        ? 'brightness(0) invert(1)' 
        : 'none';
        
    const inactiveFilter = 'grayscale(100%) opacity(0.3) brightness(0.8)';

    return (
      <div 
        key={tech.name}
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
          src={tech.icon} 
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
          transition: 'all 0.3s ease'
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          {/* Row 1 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            {techs1.map(renderTechCard)}
          </div>
          
          {/* Row 2 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            {techs2.map(renderTechCard)}
          </div>
        </div>
      </div>
    </section>
  );
}
