"use client";
import { useEffect, useState } from 'react';

export default function PartnersLogos() {
    const [partners, setPartners] = useState([]);

    useEffect(() => {
        const fetchPartners = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/partners/list`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                const data = await res.json();
                if (data.success && data.data) {
                    setPartners(data.data.filter(p => p.isVisible));
                }
            } catch (err) {
                console.error("Failed to fetch partners:", err);
            }
        };
        fetchPartners();
    }, []);

    if (!partners || partners.length === 0) return null;

    const useMarquee = partners.length >= 3;
    const marqueeDocs = useMarquee ? [...partners, ...partners, ...partners, ...partners] : partners;

    const PartnerCard = ({ partner, index }) => {
        const inner = (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: partner.websiteUrl ? 'pointer' : 'default' }}>
                {partner.logoUrl ? (
                    <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        style={{
                            maxHeight: '40px',
                            maxWidth: '150px',
                            objectFit: 'contain',
                            filter: 'grayscale(100%) opacity(0.5)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.filter = 'none'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(100%) opacity(0.5)'; }}
                    />
                ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 700, fontSize: '1rem' }}>
                        {partner.name?.charAt(0).toUpperCase()}
                    </div>
                )}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500, whiteSpace: 'nowrap' }}>{partner.name}</span>
            </div>
        );

        if (partner.websiteUrl) {
            return (
                <a key={`${partner._id}-${index}`} href={partner.websiteUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                    {inner}
                </a>
            );
        }
        return <div key={`${partner._id}-${index}`}>{inner}</div>;
    };

    return (
        <section className="section" style={{ padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#050505', overflow: 'hidden' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 500 }}>
                    Our Business Partners
                </p>
            </div>

            {useMarquee ? (
                <>
                    <style>{`
                        @keyframes marquee {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .partner-marquee { animation: marquee 30s linear infinite; }
                        .partner-marquee:hover { animation-play-state: paused; }
                    `}</style>
                    <div style={{ display: 'flex', width: 'max-content' }} className="partner-marquee">
                        <div style={{ display: 'flex', gap: '4rem', padding: '0 2rem', alignItems: 'center' }}>
                            {marqueeDocs.map((partner, index) => (
                                <PartnerCard key={`${partner._id}-${index}`} partner={partner} index={index} />
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {partners.map((partner, index) => (
                        <PartnerCard key={`${partner._id}-${index}`} partner={partner} index={index} />
                    ))}
                </div>
            )}
        </section>
    );
}
