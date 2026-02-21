'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

const CATEGORIES = ['Product', 'Service', 'Consulting', 'Subscription', 'Other'];

export default function UploadData() {
    const { user } = useAuth();
    const [form, setForm] = useState({
        date: new Date().toISOString().split('T')[0],
        revenue: '',
        expenses: '',
        sales: '',
        category: 'Product',
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [history, setHistory] = useState<typeof form[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    date: form.date,
                    revenue: Number(form.revenue),
                    expenses: Number(form.expenses),
                    sales: Number(form.sales),
                    category: form.category,
                }),
            });

            if (res.ok) {
                setStatus('success');
                setMessage('Data entry saved successfully!');
                setHistory(prev => [{ ...form }, ...prev].slice(0, 5));
                setForm(prev => ({ ...prev, revenue: '', expenses: '', sales: '' }));
            } else {
                const data = await res.json();
                setStatus('error');
                setMessage(data.message || 'Failed to save data');
            }
        } catch {
            setStatus('error');
            setMessage('Could not connect to backend. Please start the backend server.');
        }
        setTimeout(() => setStatus('idle'), 4000);
    };

    const inputStyle = {
        width: '100%',
        border: '2px solid #000',
        padding: '12px 14px',
        fontWeight: 700,
        fontSize: '15px',
        outline: 'none',
        fontFamily: 'Space Grotesk, sans-serif',
        borderRadius: '4px',
        background: '#fff',
    };

    const labelStyle = {
        display: 'block',
        fontWeight: 800,
        fontSize: '13px',
        textTransform: 'uppercase' as const,
        letterSpacing: '0.6px',
        marginBottom: '6px',
    };

    return (
        <div style={{ padding: '32px', maxWidth: '900px' }}>
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontWeight: 900, fontSize: '36px', letterSpacing: '-1px', marginBottom: '4px' }}>UPLOAD DATA</h1>
                <p style={{ color: '#555', fontWeight: 600, fontSize: '15px' }}>Add new data entries to your analytics dashboard</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Form */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '28px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '20px' }}>New Data Entry</h3>

                    {status === 'success' && (
                        <div style={{ background: '#A3E635', border: '2px solid #000', padding: '12px 16px', fontWeight: 700, marginBottom: '16px', borderRadius: '4px' }}>
                            ✅ {message}
                        </div>
                    )}
                    {status === 'error' && (
                        <div style={{ background: '#F87171', border: '2px solid #000', padding: '12px 16px', fontWeight: 700, marginBottom: '16px', borderRadius: '4px' }}>
                            ⚠️ {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                            <label style={labelStyle}>Date</label>
                            <input name="date" type="date" value={form.date} onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Revenue ($)</label>
                            <input name="revenue" type="number" min="0" placeholder="e.g. 5000" value={form.revenue} onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Expenses ($)</label>
                            <input name="expenses" type="number" min="0" placeholder="e.g. 2000" value={form.expenses} onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Sales (units)</label>
                            <input name="sales" type="number" min="0" placeholder="e.g. 120" value={form.sales} onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div>
                            <label style={labelStyle}>Category</label>
                            <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            style={{
                                padding: '14px',
                                background: status === 'loading' ? '#ccc' : '#FD9745',
                                border: '2px solid #000',
                                boxShadow: status === 'loading' ? 'none' : '4px 4px 0 #000',
                                fontWeight: 900,
                                fontSize: '15px',
                                cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                                borderRadius: '4px',
                                fontFamily: 'Space Grotesk, sans-serif',
                                letterSpacing: '0.5px',
                                marginTop: '4px',
                            }}
                        >
                            {status === 'loading' ? 'Saving...' : '📤 Submit Entry'}
                        </button>
                    </form>
                </div>

                {/* Recent Submissions */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '28px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '20px' }}>Recent Submissions</h3>
                    {history.length === 0 ? (
                        <div style={{ border: '2px dashed #ccc', padding: '32px', textAlign: 'center', color: '#888', fontWeight: 700, borderRadius: '4px' }}>
                            No entries yet.<br />Submit your first entry!
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {history.map((entry, i) => (
                                <div key={i} style={{ background: '#FEF2E8', border: '2px solid #000', padding: '12px 16px', borderRadius: '4px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                        <span style={{ fontWeight: 800, fontSize: '13px' }}>{entry.date}</span>
                                        <span style={{ background: '#FD9745', border: '1px solid #000', padding: '2px 8px', fontWeight: 700, fontSize: '11px', borderRadius: '2px' }}>{entry.category}</span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                                        <div>
                                            <p style={{ fontSize: '11px', fontWeight: 600, color: '#888' }}>REVENUE</p>
                                            <p style={{ fontWeight: 800 }}>${Number(entry.revenue).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '11px', fontWeight: 600, color: '#888' }}>EXPENSES</p>
                                            <p style={{ fontWeight: 800 }}>${Number(entry.expenses).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '11px', fontWeight: 600, color: '#888' }}>SALES</p>
                                            <p style={{ fontWeight: 800 }}>{entry.sales} units</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Info Box */}
                    <div style={{ marginTop: '20px', background: '#F0F9FF', border: '2px solid #60A5FA', padding: '14px', borderRadius: '4px' }}>
                        <p style={{ fontWeight: 800, fontSize: '13px', marginBottom: '4px' }}>💡 Tip</p>
                        <p style={{ fontWeight: 600, fontSize: '13px', color: '#444' }}>
                            Data entries are saved to MongoDB and reflected instantly in your Dashboard KPIs and Analytics charts.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
