'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
    ResponsiveContainer, CartesianGrid
} from 'recharts';

const monthlyData = [
    { name: 'Jan', revenue: 42000, expenses: 18000 },
    { name: 'Feb', revenue: 38000, expenses: 15500 },
    { name: 'Mar', revenue: 51000, expenses: 20000 },
    { name: 'Apr', revenue: 47000, expenses: 17800 },
    { name: 'May', revenue: 55000, expenses: 21000 },
    { name: 'Jun', revenue: 60000, expenses: 22500 },
];

function KpiCard({ label, value, bg, prefix = '$' }: { label: string; value: string | number; bg: string; prefix?: string }) {
    return (
        <div style={{
            background: bg,
            border: '2px solid #000',
            boxShadow: '5px 5px 0 #000',
            padding: '24px',
            borderRadius: '4px',
        }}>
            <p style={{ fontWeight: 700, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px', color: '#000' }}>{label}</p>
            <p style={{ fontWeight: 900, fontSize: '36px', color: '#000', letterSpacing: '-1px' }}>{prefix}{typeof value === 'number' ? value.toLocaleString() : value}</p>
        </div>
    );
}

const tooltipStyle = { backgroundColor: '#fff', border: '2px solid #000', boxShadow: '4px 4px 0px 0px #000', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 };

export default function Dashboard() {
    const { user } = useAuth();
    const [kpis, setKpis] = useState({ totalRevenue: 0, totalExpenses: 0, totalSales: 0, profit: 0 });

    useEffect(() => {
        const fetchKPIs = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;
                const res = await fetch('http://localhost:5000/api/data/kpi', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setKpis(data);
                }
            } catch { /* use dummy data */ }
        };
        fetchKPIs();
    }, []);

    const displayRevenue = kpis.totalRevenue || 45230;
    const displayExpenses = kpis.totalExpenses || 12450;
    const displayProfit = kpis.profit || 32780;
    const displaySales = kpis.totalSales || 1245;
    const profitMargin = ((displayProfit / displayRevenue) * 100).toFixed(1);

    return (
        <div style={{ padding: '32px', maxWidth: '1200px' }}>
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontWeight: 900, fontSize: '36px', letterSpacing: '-1px', marginBottom: '4px' }}>DASHBOARD</h1>
                <p style={{ color: '#555', fontWeight: 600, fontSize: '15px' }}>
                    Welcome back, <span style={{ color: '#FD9745', fontWeight: 800 }}>{user?.name}</span> — here's your business at a glance
                </p>
            </div>

            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '36px' }}>
                <KpiCard label="Total Revenue" value={displayRevenue} bg="#FD9745" />
                <KpiCard label="Total Expenses" value={displayExpenses} bg="#A3E635" />
                <KpiCard label="Net Profit" value={displayProfit} bg="#60A5FA" />
                <KpiCard label="Total Sales" value={displaySales} bg="#FACC15" prefix="" />
                <KpiCard label="Profit Margin" value={`${profitMargin}%`} bg="#F0E6D8" prefix="" />
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                {/* Revenue Trend Area */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '16px' }}>Revenue Trend</h3>
                    <div style={{ height: '240px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData}>
                                <defs>
                                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FD9745" stopOpacity={0.35} />
                                        <stop offset="95%" stopColor="#FD9745" stopOpacity={0.02} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                                <XAxis dataKey="name" tick={{ fontWeight: 700, fontSize: 12 }} />
                                <YAxis tick={{ fontWeight: 700, fontSize: 11 }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Area type="monotone" dataKey="revenue" stroke="#FD9745" strokeWidth={3} fill="url(#revGrad)" dot={{ stroke: '#000', strokeWidth: 2, r: 4, fill: '#FD9745' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Revenue vs Expenses Bar */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '16px' }}>Revenue vs Expenses</h3>
                    <div style={{ height: '240px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                                <XAxis dataKey="name" tick={{ fontWeight: 700, fontSize: 12 }} />
                                <YAxis tick={{ fontWeight: 700, fontSize: 11 }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="revenue" fill="#FD9745" stroke="#000" strokeWidth={2} radius={[3, 3, 0, 0]} />
                                <Bar dataKey="expenses" fill="#212121" stroke="#000" strokeWidth={2} radius={[3, 3, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '16px' }}>Quick Actions</h3>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {[
                        { label: '📈 View Full Analytics', href: '/analytics', bg: '#FD9745' },
                        { label: '🤖 ML Predictions', href: '/ml-insights', bg: '#212121', color: '#fff' },
                        { label: '📤 Upload Data', href: '/upload-data', bg: '#A3E635' },
                    ].map(action => (
                        <a
                            key={action.href}
                            href={action.href}
                            style={{
                                padding: '12px 24px',
                                background: action.bg,
                                color: action.color || '#000',
                                border: '2px solid #000',
                                boxShadow: '3px 3px 0 #000',
                                fontWeight: 800,
                                fontSize: '14px',
                                textDecoration: 'none',
                                borderRadius: '4px',
                                transition: 'transform 0.1s, box-shadow 0.1s',
                                display: 'inline-block',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLAnchorElement).style.transform = 'translate(2px,2px)';
                                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '1px 1px 0 #000';
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLAnchorElement).style.transform = '';
                                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '3px 3px 0 #000';
                            }}
                        >
                            {action.label}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
