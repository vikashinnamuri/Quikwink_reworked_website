"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Braces, Sparkles, Code2, Server, Quote, Zap, TrendingUp, ShieldCheck, Wallet, Cpu, Lightbulb, SlidersHorizontal, Layers } from 'lucide-react';
import Link from 'next/link';
import ContactForm from '../components/ContactForm';
import ParticleNetwork from '../components/ParticleNetwork';
import TechStack from '../components/TechStack';
import PartnersLogos from '../components/PartnersLogos';
import LiveApiStats from '../components/LiveApiStats';
import LiveApiChart from '../components/LiveApiChart';
import Header from '../components/Header';
import TrustedClients from '../components/TrustedClients';

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <main style={{ position: 'relative' }}>
      {/* Background Glows */}
      <div className="glow-blob glow-purple" style={{ top: '-10%', left: '-10%', width: '600px', height: '600px' }}></div>
      <div className="glow-blob glow-cyan" style={{ top: '20%', right: '-5%', width: '500px', height: '500px' }}></div>
      
      {/* Global Navbar */}
      <Header />

      {/* Hero Section */}
      <section className="section" style={{ 
        paddingTop: '10rem', 
        paddingBottom: '8rem', 
        position: 'relative',
        minHeight: '1000px',
      }}>
        {/* Masked High-Fidelity Background Image */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "url('/hero-bg-v2.jpg')", backgroundSize: 'cover', backgroundPosition: 'top center', backgroundRepeat: 'no-repeat', zIndex: 0, opacity: 0.9, pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(3,3,3,0) 0%, rgba(3,3,3,1) 90%)', zIndex: 1, pointerEvents: 'none' }}></div>
        
        {/* Cinematic Network Parallax Canvas Overlay */}
        <ParticleNetwork />
        
        {/* Foreground Content Wrapper */}
        <div className="container grid-2" style={{ position: 'relative', zIndex: 10, gap: '4rem', alignItems: 'center', marginTop: '2rem' }}>
          
          {/* Left Text */}
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeInUp} className="pill-badge" style={{ marginBottom: '2rem' }}>
              <div className="status-dot"></div>
              PREMIER DIGITAL AGENCY
            </motion.div>
            <motion.h1 variants={fadeInUp} style={{ marginBottom: '1.5rem' }}>
              We build digital solutions that <br />
              <span className="italic-serif" style={{ color: 'var(--secondary)' }}>grow your business.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} style={{ marginBottom: '2.5rem', fontSize: '1.125rem', maxWidth: '90%', color: 'var(--text-muted)' }}>
              Quikwink engineers custom AI solutions, smart automated systems, and high-performance applications tailored to your business. We replace heavy operational costs with intelligent, automated technology turning your technical bottlenecks into scalable profit centers.
            </motion.p>
            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <a href="#contact" className="btn btn-primary" style={{ textAlign: 'center' }}>
                Book a Consultation <ArrowRight size={18} style={{ marginLeft: '0.5rem', flexShrink: 0 }} />
              </a>
              <a href="#services" className="btn btn-outline" style={{ textAlign: 'center' }}>
                See How We Scale Businesses
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual (Terminal Mock) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card" 
            style={{ padding: 0 }}
          >
            <div style={{ padding: '1rem', borderBottom: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ef4444' }}></div>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#eab308' }}></div>
              <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10b981' }}></div>
              <span style={{ marginLeft: '1rem', fontSize: '0.8rem', color: '#666', fontFamily: 'monospace' }}>quikwink-ai-terminal</span>
            </div>
            <div style={{ padding: '2rem', fontFamily: 'monospace', color: '#e5e5e5', lineHeight: 1.8, fontSize: '0.9rem' }}>
              <p><span style={{ color: '#c084fc' }}>{'>'}</span> Analyzing operational inefficiencies...</p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} style={{ marginTop: '1rem' }}>
                <span style={{ color: '#22d3ee' }}>{'>'}</span> Found 40% manual overhead reduction potential. <span style={{ color: '#9ca3af' }}>[OK]</span>
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} style={{ marginTop: '1rem' }}>
                <p><span style={{ color: '#22d3ee' }}>{'>'}</span> Deploying custom business automation:</p>
                <div style={{ marginLeft: '0.5rem', marginTop: '1rem', paddingLeft: '1rem', borderLeft: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                     <span style={{ color: '#9ca3af' }}>Time Saved (Monthly)</span>
                     <span style={{ color: '#10b981' }}>+450 Hours</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                     <span style={{ color: '#9ca3af' }}>Projected Annual Savings</span>
                     <span style={{ color: '#10b981' }}>$140,000+</span>
                   </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5, repeat: Infinity, repeatType: 'reverse', duration: 0.8 }} style={{ marginTop: '1.5rem', width: '8px', height: '16px', backgroundColor: '#fff' }}></motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <TechStack />

      {/* Capabilities Section */}
      <section id="services" className="section" style={{ position: 'relative' }}>
        <div className="glow-blob glow-cyan" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '400px' }}></div>
        <div className="container" >
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2>Capabilities that <span className="italic-serif gradient-text">Scale</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Cpu size={28} color="var(--primary)" />, title: 'AI Automations & Agents', desc: 'Smart AI workers that can handle customer support, schedule bookings, and process data 24/7 without human intervention, saving you thousands in payroll.' },
              { icon: <Sparkles size={28} color="var(--primary)" />, title: 'Generative AI Solutions', desc: 'Custom tools that automatically write reports, generate marketing content, or analyze documents tailored to your brand to drastically accelerate output.' },
              { icon: <Lightbulb size={28} color="var(--primary)" />, title: 'Predictive Analytics', desc: 'Machine learning systems that analyze your business data to predict trends, find hidden insights, and uncover entirely new revenue streams.' },
              { icon: <Server size={28} color="var(--primary)" />, title: 'AI-Powered Workflows', desc: 'Upgrade your existing operations by integrating AI to read invoices, route emails, and cut your manual workload and human error in half.' },
              { icon: <ShieldCheck size={28} color="var(--primary)" />, title: 'Custom AI Training', desc: 'We securely train specialized AI models exclusively on your private company policies and data so it understands your business perfectly.' },
              { icon: <Braces size={28} color="var(--primary)" />, title: 'Web Applications', desc: 'Fast, secure, and highly scalable web platforms engineered from scratch to handle thousands of users effortlessly as your business grows.' },
              { icon: <SlidersHorizontal size={28} color="var(--primary)" />, title: 'Mobile Apps', desc: 'Engaging, cross-platform mobile experiences that bring your services directly into the pockets of your audience, driving higher retention.' },
              { icon: <Layers size={28} color="var(--primary)" />, title: 'E-Commerce Platforms', desc: 'Custom online stores optimized for insane speed, secure payment flows, and maximizing your daily conversions and sales revenue.' }
            ].map((service, i) => (
              <motion.div 
                key={i} 
                className="glass-card"
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.15 } }
                }}
              >
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', backgroundColor: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '1px solid rgba(168,85,247,0.2)' }}>
                  {service.icon}
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: '#fff' }}>{service.title}</h3>
                <p>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Path to Adoption Stepper */}
      <section id="how-it-works" className="section">
        <div className="container">
          <h2 style={{ marginBottom: '4rem' }}>Path to <span className="italic-serif text-muted" style={{ color: 'var(--text-muted)' }}>AI Adoption</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
            {[
              { step: '01', title: 'Discovery & Strategy', text: 'We sit down with you to understand your exact business goals and map out a practical digital strategy.' },
              { step: '02', title: 'Design & Blueprint', text: 'We design the user experience and create visual prototypes so you know exactly how it will look and feel.' },
              { step: '03', title: 'Custom Development', text: 'Our team codes your solution from scratch, keeping you updated with transparent progress at every milestone.' },
              { step: '04', title: 'Rigorous Testing', text: 'We test your product across all devices to ensure it is bug-free, lightning-fast, and easy to use.' },
              { step: '05', title: 'Launch & Support', text: 'We handle the deployment and provide ongoing maintenance to keep your platform running smoothly 24/7.' }
            ].map((item, index) => (
              <div key={index} style={{ borderTop: '2px solid var(--card-border)', paddingTop: '2rem' }}>
                <div style={{ fontSize: '1.75rem', color: 'var(--primary)', fontWeight: 300, fontFamily: 'var(--font-playfair)', marginBottom: '1rem' }}>{item.step}</div>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '1rem', color: '#fff' }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Stats Section */}
      <section id="engineering" className="section" style={{ backgroundColor: '#050505', borderTop: '1px solid var(--card-border)', borderBottom: '1px solid var(--card-border)' }}>
        <div className="container grid-2" style={{ gap: '5rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2.5rem', lineHeight: 1.2 }}>Why Businesses choose <span className="gradient-text">Quikwink team</span></h2>
            <p style={{ marginBottom: '3rem', color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
              We don't just write code; we build reliable digital systems that generate immediate value and require zero technical headaches on your end.
            </p>
            <div className="grid-2" style={{ gap: '2.5rem' }}>
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Zap size={20} color="#fff" />
                </div>
                <h4 style={{ color: '#fff', marginBottom: '0.75rem', fontSize: '1.1rem' }}>Fast Delivery</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>We turn your ideas into reality in weeks, not months, getting your business to market much faster.</p>
              </div>
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <TrendingUp size={20} color="#fff" />
                </div>
                <h4 style={{ color: '#fff', marginBottom: '0.75rem', fontSize: '1.1rem' }}>Built to Grow</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>No matter how many new customers you get, our platforms handle the traffic effortlessly.</p>
              </div>
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <ShieldCheck size={20} color="#fff" />
                </div>
                <h4 style={{ color: '#fff', marginBottom: '0.75rem', fontSize: '1.1rem' }}>Absolute Security</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>We treat your data safely with enterprise-level security rules built-in from day one to protect your privacy.</p>
              </div>
              <div>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Wallet size={20} color="#fff" />
                </div>
                <h4 style={{ color: '#fff', marginBottom: '0.75rem', fontSize: '1.1rem' }}>Cost Effective</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>We build smart systems that reduce your operational costs and pay for themselves over time.</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
             <LiveApiChart />
          </motion.div>
        </div>
      </section>

      {/* Business Impact by the Numbers */}
      <section className="section" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div className="glass-card" style={{ padding: '2.5rem 2rem', borderTop: '2px solid rgba(168, 85, 247, 0.5)' }}>
              <h3 style={{ fontSize: '3rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 700 }}>40%</h3>
              <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Reduction in Overhead</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Average cut in manual operational costs across our clients.</p>
            </div>
            <div className="glass-card" style={{ padding: '2.5rem 2rem', borderTop: '2px solid rgba(34, 211, 238, 0.5)' }}>
              <h3 style={{ fontSize: '3rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 700 }}>24/7</h3>
              <p style={{ color: '#22d3ee', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Scalable Runtime</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Intelligent AI systems that work around the clock without breaks.</p>
            </div>
            <div className="glass-card" style={{ padding: '2.5rem 2rem', borderTop: '2px solid rgba(16, 185, 129, 0.5)' }}>
              <h3 style={{ fontSize: '3rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 700 }}>3x</h3>
              <p style={{ color: '#10b981', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Faster Time-to-Market</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Accelerated development cycles compared to traditional in-house hiring.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Testimonials Section */}
      <section id="testimonials" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Built for <span className="italic-serif text-muted">Scale</span></h2>
          </div>
          <ClientTestimonials />
        </div>
      </section>

      {/* Partnership Ecosystem */}
      <PartnersLogos />
      <TrustedClients />

      {/* Contact Form CTA */}
      <section id="contact" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-blob glow-purple" style={{ bottom: '-20%', left: '20%', width: '1000px', height: '600px' }}></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1.5rem' }}>
            Let's Build Your <br />
            <span className="gradient-text italic-serif" style={{ fontSize: '110%' }}>AI Product.</span>
          </h1>
          <p style={{ margin: '0 auto 4rem', fontSize: '1.125rem', maxWidth: '600px' }}>
            Skip the learning curve. Leave the scaling, infrastructure, and heavy-lifting to us.
          </p>
          <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left', backgroundColor: 'rgba(10,10,10,0.5)' }}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Proper Footer with Navigation */}
      <footer style={{ borderTop: '1px solid var(--card-border)', padding: '6rem 0 3rem', backgroundColor: '#050505' }}>
        <div className="container">
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
              
              {/* Brand Col */}
              <div style={{ maxWidth: '300px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>
                   <img src="/icon-192.png" alt="Quikwink" style={{ width: '32px', height: '32px', borderRadius: '6px' }} /> Quikwink
                 </div>
                 <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                   We engineer production-ready AI systems and scalable web applications that deliver immediate business ROI.
                 </p>
              </div>

              {/* Nav Cols */}
              <div>
                 <h4 style={{ color: '#fff', marginBottom: '1.5rem', fontSize: '1rem' }}>Capabilities</h4>
                 <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                    <li><a href="#services" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Generative AI</a></li>
                    <li><a href="#services" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>AI Agents</a></li>
                    <li><a href="#services" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Model Fine-Tuning</a></li>
                    <li><a href="#engineering" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Enterprise Security</a></li>
                 </ul>
              </div>

              <div>
                 <h4 style={{ color: '#fff', marginBottom: '1.5rem', fontSize: '1rem' }}>Company</h4>
                 <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                    <li><a href="#engineering" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Our Process</a></li>
                    <li><a href="#contact" style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Contact Us</a></li>
                    <li><Link href="/blogs" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Engineering Blog</Link></li>
                    <li><Link href="/admin/login" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.target.style.color='var(--primary)'} onMouseLeave={(e)=>e.target.style.color='var(--text-muted)'}>Partner Portal ↗</Link></li>
                 </ul>
              </div>

           </div>
           
           {/* Copyright Strip */}
           <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>© {new Date().getFullYear()} Quikwink Agency. All rights reserved.</p>
              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem' }}>
                 <Link href="#" style={{ color: 'var(--text-muted)' }}>Privacy Policy</Link>
                 <Link href="#" style={{ color: 'var(--text-muted)' }}>Terms of Service</Link>
              </div>
           </div>
        </div>
      </footer>
    </main>
  );
}

// Sub-component to fetch and render testimonials from API
function ClientTestimonials() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/testimonials/list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(d => {
        if(d.success) setData(d.data || []);
      })
      .catch(err => {
        console.error("Testimonials fetch error:", err);
        setData("error");
      });
  }, []);

  if (data === null) return <p style={{ textAlign: 'center' }}>Loading cases...</p>;
  if (data === "error" || data.length === 0) return <p style={{ textAlign: 'center' }}>Case studies temporarily unavailable.</p>;

  // Duplicate cards for seamless infinite loop
  const doubled = [...data, ...data];

  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonial-track {
          display: flex;
          gap: 2rem;
          width: max-content;
          animation: marquee-scroll ${Math.max(data.length * 6, 20)}s linear infinite;
        }
        .testimonial-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="testimonial-track">
        {doubled.map((t, i) => (
          <div key={i} className="glass-card" style={{ 
            minWidth: '420px', 
            maxWidth: '420px',
            flexShrink: 0, 
            position: 'relative',
            padding: '2rem',
            borderRadius: '1rem',
          }}>
            <Quote size={36} color="var(--primary)" style={{ opacity: 0.15, position: 'absolute', top: '1.5rem', right: '1.5rem' }} />
            
            {/* Star Rating */}
            <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }}>
              {[...Array(t.rating || 5)].map((_, s) => (
                <span key={s} style={{ color: '#f59e0b', fontSize: '1rem' }}>★</span>
              ))}
            </div>

            <p style={{ color: '#e5e5e5', fontStyle: 'italic', lineHeight: 1.7, fontSize: '1rem', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
              "{t.message}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--card-border)', paddingTop: '1.5rem' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(99,102,241,0.3))', border: '2px solid rgba(168,85,247,0.4)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', flexShrink: 0 }}>
                {t.clientName?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.2rem' }}>{t.clientName}</h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
