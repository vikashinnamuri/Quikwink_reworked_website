"use client";
import { useEffect, useState } from 'react';

export default function TrustedClients() {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/clients/list`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                const data = await res.json();
                if (data.success && data.data) {
                    setClients(data.data.filter(c => c.isVisible));
                }
            } catch (err) {
                console.error("Failed to fetch clients:", err);
            }
        };
        fetchClients();
    }, []);

    if (!clients || clients.length === 0) return null;

    const useMarquee = clients.length >= 3;
    const marqueeDocs = useMarquee ? [...clients, ...clients, ...clients, ...clients] : clients;

    const ClientCard = ({ client, index }) => {
        const inner = (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: client.websiteUrl ? 'pointer' : 'default' }}>
                {client.logoUrl ? (
                    <img
                        src={client.logoUrl}
                        alt={client.name}
                        style={{ maxHeight: '40px', maxWidth: '150px', objectFit: 'contain', filter: 'grayscale(100%) opacity(0.5)', transition: 'all 0.3s ease' }}
                        onMouseEnter={(e) => { e.currentTarget.style.filter = 'none'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(100%) opacity(0.5)'; }}
                    />
                ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)', fontWeight: 700, fontSize: '1rem' }}>
                        {client.name?.charAt(0).toUpperCase()}
                    </div>
                )}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 500, whiteSpace: 'nowrap' }}>{client.name}</span>
            </div>
        );

        if (client.websiteUrl) {
            return (
                <a key={`${client._id}-${index}`} href={client.websiteUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                    {inner}
                </a>
            );
        }
        return <div key={`${client._id}-${index}`}>{inner}</div>;
    };

    return (
        <section style={{ padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#060606', overflow: 'hidden' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 500 }}>
                    Our Trusted Clients
                </p>
            </div>

            {useMarquee ? (
                <>
                    <style>{`
                        @keyframes client-marquee {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .client-marquee-track { animation: client-marquee 28s linear infinite; }
                        .client-marquee-track:hover { animation-play-state: paused; }
                    `}</style>
                    <div style={{ display: 'flex', width: 'max-content' }} className="client-marquee-track">
                        <div style={{ display: 'flex', gap: '4rem', padding: '0 2rem', alignItems: 'center' }}>
                            {marqueeDocs.map((client, index) => (
                                <ClientCard key={`${client._id}-${index}`} client={client} index={index} />
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {clients.map((client, index) => (
                        <ClientCard key={`${client._id}-${index}`} client={client} index={index} />
                    ))}
                </div>
            )}
        </section>
    );
}
