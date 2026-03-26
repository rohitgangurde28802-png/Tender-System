import { mockAuditLogs, mockTenders, mockVendors } from '../../data/mockData';
import { HiOutlineShieldCheck, HiOutlineExclamation, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineArrowSmUp } from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Tooltip, Legend, Filler);

const opts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, usePointStyle: true } }, tooltip: { backgroundColor: '#1a1a2e', padding: 12, cornerRadius: 8 } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } } },
};

export default function AuditDashboard() {
    const complianceTrend = {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
            { label: 'Score %', data: [88, 90, 89, 92, 91, 93, 91.5, 94], borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)', fill: true, tension: 0.4, pointRadius: 5 },
            { label: 'Target', data: [90, 90, 90, 90, 90, 90, 90, 90], borderColor: '#64748b', borderDash: [5, 5], pointRadius: 0, fill: false },
        ],
    };

    const riskCategories = {
        labels: ['Process Violation', 'Documentation Gap', 'Timeline Breach', 'Conflict of Interest', 'Data Integrity', 'Unauthorized Change'],
        datasets: [{ data: [3, 5, 4, 1, 2, 2], backgroundColor: 'rgba(248,113,113,0.6)', borderRadius: 6 }],
    };

    const auditOutcomes = {
        labels: ['Clean', 'Minor Findings', 'Major Findings', 'Non-Compliant'],
        datasets: [{ data: [8, 3, 1, 0], backgroundColor: ['#34d399', '#fbbf24', '#f87171', '#ef4444'], borderWidth: 0, spacing: 3, borderRadius: 4 }],
    };

    const alertLogs = mockAuditLogs.filter(l => l.type === 'alert' || l.type === 'reject');

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Audit & Compliance Dashboard</h1>
                    <p className="page-subtitle">Compliance monitoring, risk assessment, and audit trail</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { label: 'Compliance Score', value: '91.5%', color: '#34d399', bg: 'rgba(52,211,153,0.15)' },
                    { label: 'Active Alerts', value: '3', color: '#f87171', bg: 'rgba(248,113,113,0.15)' },
                    { label: 'Audits Completed', value: '12', color: '#818cf8', bg: 'rgba(99,102,241,0.15)' },
                    { label: 'Process Violations', value: '2', color: '#fbbf24', bg: 'rgba(251,191,36,0.15)' },
                ].map((k, i) => (
                    <div key={i} className="kpi-card" style={{ background: `linear-gradient(135deg, ${k.bg}, transparent)` }}>
                        <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
                        <div className="kpi-label">{k.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineShieldCheck /></div>Compliance Score Trend</div>
                    <div style={{ height: 280 }}><Line data={complianceTrend} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: true, ...opts.plugins.legend } } }} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(248,113,113,0.15)', color: '#f87171' }}><HiOutlineExclamation /></div>Risk Categories</div>
                    <div style={{ height: 280 }}><Bar data={riskCategories} options={{ ...opts, indexAxis: 'y', plugins: { ...opts.plugins, legend: { display: false } } }} /></div>
                </div>
            </div>

            <div className="grid-2">
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineCheckCircle /></div>Audit Outcomes</div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Doughnut data={auditOutcomes} options={{ ...opts, scales: {}, cutout: '60%' }} />
                    </div>
                </div>

                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <HiOutlineExclamation style={{ color: '#f87171' }} /> Active Alerts & Red Flags
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {alertLogs.map(log => (
                            <div key={log.id} style={{ padding: '12px 16px', background: 'rgba(248,113,113,0.08)', borderRadius: 'var(--border-radius)', borderLeft: '3px solid #f87171' }}>
                                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{log.action}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{log.details}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{log.timestamp} • {log.user}</div>
                            </div>
                        ))}
                        <div style={{ padding: '12px 16px', background: 'rgba(251,191,36,0.08)', borderRadius: 'var(--border-radius)', borderLeft: '3px solid #fbbf24' }}>
                            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Low Compliance Warning</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>2 vendors below 75% compliance threshold</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Auto-detected • System Alert</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Compliance Checklist */}
            <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>📋 Compliance Checklist Summary</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
                    {[
                        { item: 'Public Procurement Act Compliance', status: 'pass' },
                        { item: 'Data Protection Compliance', status: 'pass' },
                        { item: 'RTI Disclosure Requirements', status: 'pass' },
                        { item: 'Digital Signature Verification', status: 'pass' },
                        { item: 'Vendor Eligibility Verification', status: 'warning' },
                        { item: 'Financial Audit Trail Complete', status: 'pass' },
                        { item: 'Evaluation Committee Quorum', status: 'pass' },
                        { item: 'Conflict of Interest Declaration', status: 'warning' },
                        { item: 'Document Retention Policy', status: 'pass' },
                    ].map((c, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--bg-glass)', borderRadius: 'var(--border-radius-sm)' }}>
                            {c.status === 'pass' ? <HiOutlineCheckCircle style={{ color: '#34d399', flexShrink: 0 }} /> : <HiOutlineExclamation style={{ color: '#fbbf24', flexShrink: 0 }} />}
                            <span style={{ fontSize: 13 }}>{c.item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
