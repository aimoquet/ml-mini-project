'use client';

import { useState } from 'react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const weeklyData = [
    { name: 'Mon', revenue: 4200, expenses: 2400 },
    { name: 'Tue', revenue: 3800, expenses: 1900 },
    { name: 'Wed', revenue: 5100, expenses: 3800 },
    { name: 'Thu', revenue: 4700, expenses: 2900 },
    { name: 'Fri', revenue: 6200, expenses: 3200 },
    { name: 'Sat', revenue: 5500, expenses: 2100 },
    { name: 'Sun', revenue: 3900, expenses: 1800 },
];

const monthlyData = [
    { name: 'Jan', revenue: 42000, expenses: 18000 },
    { name: 'Feb', revenue: 38000, expenses: 15500 },
    { name: 'Mar', revenue: 51000, expenses: 20000 },
    { name: 'Apr', revenue: 47000, expenses: 17800 },
    { name: 'May', revenue: 55000, expenses: 21000 },
    { name: 'Jun', revenue: 60000, expenses: 22500 },
];

const pieData = [
    { name: 'Marketing', value: 400 },
    { name: 'Operations', value: 300 },
    { name: 'R&D', value: 300 },
    { name: 'Sales', value: 200 },
];

const COLORS = ['#FD9745', '#A3E635', '#60A5FA', '#F87171'];
const tooltipStyle = { backgroundColor: '#fff', border: '2px solid #000', boxShadow: '4px 4px 0px 0px #000', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 };

type FilterType = 'week' | 'month';

export default function Analytics() {
    const [filter, setFilter] = useState<FilterType>('week');
    const data = filter === 'week' ? weeklyData : monthlyData;

    const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
    const totalExpenses = data.reduce((s, d) => s + d.expenses, 0);
    const avgRevenue = Math.round(totalRevenue / data.length);
    const maxRevenue = Math.max(...data.map(d => d.revenue));
    const totalProfit = totalRevenue - totalExpenses;

    return (
        <div style={{ padding: '32px', maxWidth: '1200px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h1 style={{ fontWeight: 900, fontSize: '36px', letterSpacing: '-1px', marginBottom: '4px' }}>ANALYTICS</h1>
                    <p style={{ color: '#555', fontWeight: 600, fontSize: '15px' }}>Deep-dive into your revenue & expense data</p>
                </div>
                {/* Filter */}
                <div style={{ display: 'flex', gap: '0', border: '2px solid #000', boxShadow: '3px 3px 0 #000', borderRadius: '4px', overflow: 'hidden' }}>
                    {(['week', 'month'] as FilterType[]).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '10px 22px',
                                fontWeight: 800,
                                fontSize: '13px',
                                background: filter === f ? '#FD9745' : '#fff',
                                color: '#000',
                                border: 'none',
                                borderRight: f === 'week' ? '2px solid #000' : 'none',
                                cursor: 'pointer',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                            }}
                        >
                            {f === 'week' ? 'This Week' : 'This Month'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
                {[
                    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, bg: '#FD9745' },
                    { label: 'Total Expenses', value: `$${totalExpenses.toLocaleString()}`, bg: '#A3E635' },
                    { label: 'Total Profit', value: `$${totalProfit.toLocaleString()}`, bg: '#60A5FA' },
                    { label: 'Avg Revenue/Day', value: `$${avgRevenue.toLocaleString()}`, bg: '#FACC15' },
                ].map(s => (
                    <div key={s.label} style={{ background: s.bg, border: '2px solid #000', boxShadow: '4px 4px 0 #000', padding: '16px', borderRadius: '4px' }}>
                        <p style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>{s.label}</p>
                        <p style={{ fontWeight: 900, fontSize: '22px' }}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                {/* Line Chart */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '16px' }}>Revenue vs Expenses</h3>
                    <div style={{ height: '280px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                                <XAxis dataKey="name" tick={{ fontWeight: 700, fontSize: 12 }} />
                                <YAxis tick={{ fontWeight: 700, fontSize: 11 }} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Legend wrapperStyle={{ fontWeight: 700 }} />
                                <Line type="monotone" dataKey="revenue" stroke="#FD9745" strokeWidth={3} dot={{ stroke: '#000', strokeWidth: 2, r: 5, fill: '#FD9745' }} activeDot={{ r: 7 }} />
                                <Line type="monotone" dataKey="expenses" stroke="#212121" strokeWidth={3} dot={{ stroke: '#000', strokeWidth: 2, r: 5, fill: '#212121' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px', marginBottom: '16px' }}>Expense Breakdown</h3>
                    <div style={{ height: '280px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={65} outerRadius={105} paddingAngle={5} dataKey="value" stroke="#000" strokeWidth={2}>
                                    {pieData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={tooltipStyle} />
                                <Legend wrapperStyle={{ fontWeight: 700 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bar Chart */}
            <div style={{ background: '#fff', border: '2px solid #000', boxShadow: '5px 5px 0 #000', borderRadius: '4px', padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontWeight: 800, fontSize: '17px' }}>Revenue Performance</h3>
                    <span style={{ background: '#FD9745', border: '2px solid #000', padding: '4px 12px', fontWeight: 800, fontSize: '13px' }}>
                        Peak: ${maxRevenue.toLocaleString()}
                    </span>
                </div>
                <div style={{ height: '240px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                            <XAxis dataKey="name" tick={{ fontWeight: 700, fontSize: 12 }} />
                            <YAxis tick={{ fontWeight: 700, fontSize: 11 }} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Bar dataKey="revenue" fill="#FD9745" stroke="#000" strokeWidth={2} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
