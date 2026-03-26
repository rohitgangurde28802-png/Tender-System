import { mockVendors } from '../../data/mockData';
import { HiOutlineUserGroup, HiOutlineTrendingUp, HiOutlineStar, HiOutlineLocationMarker, HiOutlineArrowSmUp } from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const opts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, usePointStyle: true } }, tooltip: { backgroundColor: '#1a1a2e', padding: 12, cornerRadius: 8 } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } } },
};

export default function VendorAnalytics() {
    const participationTrend = {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
            { label: 'New Vendors', data: [3, 4, 2, 5, 3, 1, 4, 2], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
            { label: 'Repeat Vendors', data: [8, 12, 10, 15, 11, 7, 12, 6], borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)', fill: true, tension: 0.4 },
        ],
    };

    const cities = {};
    mockVendors.forEach(v => { cities[v.city] = (cities[v.city] || 0) + 1; });
    const geoData = {
        labels: Object.keys(cities),
        datasets: [{ data: Object.values(cities), backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#ec4899', '#8b5cf6', '#14b8a6', '#f87171'], borderWidth: 0, spacing: 3, borderRadius: 4 }],
    };

    const types = {};
    mockVendors.forEach(v => { types[v.type] = (types[v.type] || 0) + 1; });
    const typeData = {
        labels: Object.keys(types),
        datasets: [{ data: Object.values(types), backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 6 }],
    };

    const ratingDistribution = {
        labels: ['< 3.0', '3.0-3.5', '3.5-4.0', '4.0-4.5', '4.5-5.0'],
        datasets: [{ data: [1, 1, 3, 4, 3], backgroundColor: ['#f87171', '#fbbf24', '#38bdf8', '#34d399', '#818cf8'], borderWidth: 0, borderRadius: 6 }],
    };

    const avgRating = (mockVendors.reduce((s, v) => s + v.rating, 0) / mockVendors.length).toFixed(1);

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Vendor Analytics</h1>
                    <p className="page-subtitle">Participation trends, performance analysis, and geographic distribution</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { label: 'Total Vendors', value: mockVendors.length, color: '#818cf8', bg: 'rgba(99,102,241,0.15)' },
                    { label: 'Avg Rating', value: avgRating, color: '#fbbf24', bg: 'rgba(251,191,36,0.15)' },
                    { label: 'Active Vendors', value: mockVendors.filter(v => v.status === 'active').length, color: '#34d399', bg: 'rgba(52,211,153,0.15)' },
                    { label: 'Avg Win Rate', value: `${Math.round(mockVendors.reduce((s, v) => s + (v.wins / Math.max(v.tenders, 1)), 0) / mockVendors.length * 100)}%`, color: '#2dd4bf', bg: 'rgba(45,212,191,0.15)' },
                ].map((k, i) => (
                    <div key={i} className="kpi-card" style={{ background: `linear-gradient(135deg, ${k.bg}, transparent)` }}>
                        <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
                        <div className="kpi-label">{k.label}</div>
                        <div className="kpi-change positive"><HiOutlineArrowSmUp /> Growing</div>
                    </div>
                ))}
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineTrendingUp /></div>Participation Trends</div>
                    <div style={{ height: 280 }}><Line data={participationTrend} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: true, ...opts.plugins.legend } } }} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(251,191,36,0.15)', color: '#fbbf24' }}><HiOutlineStar /></div>Rating Distribution</div>
                    <div style={{ height: 280 }}><Bar data={ratingDistribution} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: false } } }} /></div>
                </div>
            </div>

            <div className="grid-2">
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(236,72,153,0.15)', color: '#f472b6' }}><HiOutlineLocationMarker /></div>Geographic Distribution</div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Doughnut data={geoData} options={{ ...opts, scales: {}, cutout: '55%' }} />
                    </div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineUserGroup /></div>Vendors by Type</div>
                    <div style={{ height: 280 }}><Bar data={typeData} options={{ ...opts, indexAxis: 'y', plugins: { ...opts.plugins, legend: { display: false } } }} /></div>
                </div>
            </div>

            {/* Top Performers */}
            <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>🏆 Top Performing Vendors</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead><tr><th>Rank</th><th>Vendor</th><th>Rating</th><th>Win Rate</th><th>Compliance</th><th>City</th></tr></thead>
                        <tbody>
                            {[...mockVendors].sort((a, b) => b.rating - a.rating).slice(0, 5).map((v, i) => (
                                <tr key={v.id}>
                                    <td><span style={{ fontSize: 18 }}>{['🥇', '🥈', '🥉', '4️⃣', '5️⃣'][i]}</span></td>
                                    <td><strong>{v.name}</strong><br /><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.type}</span></td>
                                    <td><strong style={{ color: '#fbbf24' }}>{v.rating}</strong>/5.0</td>
                                    <td>{Math.round(v.wins / v.tenders * 100)}%</td>
                                    <td><span style={{ color: v.compliance >= 90 ? '#34d399' : '#fbbf24' }}>{v.compliance}%</span></td>
                                    <td>{v.city}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
