"use client";
import { useEffect, useRef } from 'react';

export default function ParticleNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    let particles = [];
    const particleCount = 120; // Increased density
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Smooth Parallax State & Interaction
    let mouse = { x: canvas.width / 2, y: canvas.height / 2, moved: false };
    let targetMouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const handleMouseMove = (e) => {
        targetMouse.x = e.clientX;
        targetMouse.y = e.clientY;
        mouse.moved = true;
    };
    window.addEventListener('mousemove', handleMouseMove);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * (canvas.height || 1000);
        this.vx = (Math.random() - 0.5) * 1.2; // 3x faster drift
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = Math.random() * 2 + 1; // Slightly larger base
        this.pulseSeed = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.05 + 0.02;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulseSeed += this.pulseSpeed;
        
        // Wrap around seamlessly
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
      
      draw(parallaxX, parallaxY) {
        ctx.beginPath();
        const drawX = this.x + parallaxX * (this.size * 0.5);
        const drawY = this.y + parallaxY * (this.size * 0.5);
        
        // Pulsating size based on sine wave
        const pulsatingSize = this.size + Math.sin(this.pulseSeed) * 0.8;
        
        ctx.arc(drawX, drawY, Math.max(0.1, pulsatingSize), 0, Math.PI * 2);
        
        // Dynamic opacity based on pulse
        const opacity = 0.4 + Math.sin(this.pulseSeed) * 0.3;
        ctx.fillStyle = `rgba(34, 211, 238, ${opacity})`; 
        ctx.fill();

        // Intense glowing effect on larger/bright nodes
        if (this.size > 2 || opacity > 0.6) {
           ctx.shadowBlur = 15;
           ctx.shadowColor = 'rgba(34, 211, 238, 1)';
           ctx.fill();
           ctx.shadowBlur = 0; // reset
        }
      }
    }
    
    // Initialize points
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Interpolate mouse smoothly
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Calculate global parallax offset
      const parallaxX = (mouse.x - canvas.width / 2) * -0.05;
      const parallaxY = (mouse.y - canvas.height / 2) * -0.05;

      for (let i = 0; i < particleCount; i++) {
        particles[i].update();
        particles[i].draw(parallaxX, parallaxY);
        
        // Render lines between nearby particles
        for (let j = i + 1; j < particleCount; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Draw lines between nodes
            if (distance < 160) {
                const drawX1 = particles[i].x + parallaxX * (particles[i].size * 0.5);
                const drawY1 = particles[i].y + parallaxY * (particles[i].size * 0.5);
                const drawX2 = particles[j].x + parallaxX * (particles[j].size * 0.5);
                const drawY2 = particles[j].y + parallaxY * (particles[j].size * 0.5);

                ctx.beginPath();
                // Add a "shooting data" pulse chance
                let lineOpacity = Number(0.3 - (distance / 160) * 0.3).toFixed(2);
                if (Math.random() < 0.001) { lineOpacity = 0.9; ctx.lineWidth = 2; } else { ctx.lineWidth = 1; }
                
                ctx.strokeStyle = `rgba(34, 211, 238, ${lineOpacity})`; 
                ctx.moveTo(drawX1, drawY1);
                ctx.lineTo(drawX2, drawY2);
                ctx.stroke();
            }
        }

        // Draw Interactive Mouse Connection Line
        if (mouse.moved) {
            const mdx = particles[i].x + parallaxX * (particles[i].size * 0.5) - mouse.x;
            const mdy = particles[i].y + parallaxY * (particles[i].size * 0.5) - mouse.y;
            const mDistance = Math.sqrt(mdx * mdx + mdy * mdy);
            
            if (mDistance < 200) {
                ctx.beginPath();
                const mOpacity = 0.5 - (mDistance / 200) * 0.5;
                ctx.strokeStyle = `rgba(168, 85, 247, ${mOpacity})`; // Inject Purple hue into interactive links
                ctx.lineWidth = 1.5;
                ctx.moveTo(particles[i].x + parallaxX * (particles[i].size * 0.5), particles[i].y + parallaxY * (particles[i].size * 0.5));
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2, /* Placed precisely between the background image and the text */
        opacity: 0.9,
      }}
    />
  );
}
