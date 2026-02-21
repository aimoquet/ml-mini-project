'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const navItems = [
    { label: '📊 Dashboard', href: '/dashboard' },
    { label: '📈 Analytics', href: '/analytics' },
    { label: '🤖 ML Insights', href: '/ml-insights' },
    { label: '📤 Upload Data', href: '/upload-data' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <aside
            style={{
                width: '240px',
                minHeight: '100vh',
                background: '#1a1a1a',
                borderRight: '3px solid #000',
                display: 'flex',
                flexDirection: 'column',
                padding: '0',
                flexShrink: 0,
                position: 'sticky',
                top: 0,
            }}
        >
            {/* Logo */}
            <div style={{
                padding: '24px 20px',
                borderBottom: '2px solid #333',
            }}>
                <div style={{
                    background: '#FD9745',
                    border: '2px solid #000',
                    boxShadow: '3px 3px 0 #000',
                    padding: '10px 14px',
                    display: 'inline-block',
                }}>
                    <span style={{ fontWeight: 800, fontSize: '18px', color: '#000', letterSpacing: '-0.5px' }}>
                        ML⚡DASH
                    </span>
                </div>
            </div>

            {/* Nav Links */}
            <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            style={{
                                display: 'block',
                                padding: '11px 14px',
                                fontWeight: 700,
                                fontSize: '14px',
                                color: isActive ? '#000' : '#d0d0d0',
                                background: isActive ? '#FD9745' : 'transparent',
                                border: isActive ? '2px solid #000' : '2px solid transparent',
                                boxShadow: isActive ? '3px 3px 0 #000' : 'none',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                transition: 'all 0.15s ease',
                                letterSpacing: '0.3px',
                            }}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* User + Logout */}
            <div style={{
                padding: '16px 20px',
                borderTop: '2px solid #333',
            }}>
                {user && (
                    <div style={{ marginBottom: '10px' }}>
                        <p style={{ color: '#888', fontSize: '11px', marginBottom: '2px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px' }}>Logged in as</p>
                        <p style={{ color: '#f0f0f0', fontWeight: 700, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</p>
                    </div>
                )}
                <button
                    onClick={logout}
                    style={{
                        width: '100%',
                        padding: '9px',
                        background: 'transparent',
                        border: '2px solid #555',
                        color: '#aaa',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => {
                        (e.target as HTMLButtonElement).style.borderColor = '#F87171';
                        (e.target as HTMLButtonElement).style.color = '#F87171';
                    }}
                    onMouseLeave={e => {
                        (e.target as HTMLButtonElement).style.borderColor = '#555';
                        (e.target as HTMLButtonElement).style.color = '#aaa';
                    }}
                >
                    Logout →
                </button>
            </div>
        </aside>
    );
}
