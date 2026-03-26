import { mockTenders, dashboardStats, mockBids, mockAuditLogs } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
    HiOutlineDocumentText, HiOutlineTrendingUp, HiOutlineUserGroup,
    HiOutlineClock, HiOutlineCurrencyRupee, HiOutlineShieldCheck,
    HiOutlineExclamation, HiOutlineArrowSmUp, HiOutlineArrowSmDown,
    HiOutlineChevronRight,
} from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a1a2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, titleFont: { family: 'Inter' }, bodyFont: { family: 'Inter' }, padding: 12, cornerRadius: 8 } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } } },
};

export default function Dashboard() {
    const { user } = useAuth();
    const recentTenders = mockTenders.slice(0, 5);
    const stats = dashboardStats;

    const kpis = [
        { label: 'Total Tenders', value: stats.totalTenders, icon: <HiOutlineDocumentText />, bg: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))', iconBg: 'rgba(99,102,241,0.2)', color: '#818cf8', change: '+3', positive: true },
        { label: 'Active Tenders', value: stats.activeTenders, icon: <HiOutlineTrendingUp />, bg: 'linear-gradient(135deg, rgba(52,211,153,0.15), rgba(52,211,153,0.05))', iconBg: 'rgba(52,211,153,0.2)', color: '#34d399', change: '+2', positive: true },
        { label: 'Total Bidders', value: stats.totalBidders, icon: <HiOutlineUserGroup />, bg: 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(251,191,36,0.05))', iconBg: 'rgba(251,191,36,0.2)', color: '#fbbf24', change: '+12', positive: true },
        { label: 'Avg Processing (Days)', value: stats.avgProcessingDays, icon: <HiOutlineClock />, bg: 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(14,165,233,0.05))', iconBg: 'rgba(14,165,233,0.2)', color: '#38bdf8', change: '-5', positive: true },
        { label: 'Total Value', value: formatCurrency(stats.totalValue), icon: <HiOutlineCurrencyRupee />, bg: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(236,72,153,0.05))', iconBg: 'rgba(236,72,153,0.2)', color: '#f472b6', change: '+18%', positive: true },
        { label: 'Avg Savings', value: `${stats.avgSavings}%`, icon: <HiOutlineTrendingUp />, bg: 'linear-gradient(135deg, rgba(20,184,166,0.15), rgba(20,184,166,0.05))', iconBg: 'rgba(20,184,166,0.2)', color: '#2dd4bf', change: '+1.2%', positive: true },
        { label: 'Compliance Rate', value: `${stats.complianceRate}%`, icon: <HiOutlineShieldCheck />, bg: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))', iconBg: 'rgba(139,92,246,0.2)', color: '#a78bfa', change: '+2.1%', positive: true },
        { label: 'Pending Approvals', value: stats.pendingApprovals, icon: <HiOutlineExclamation />, bg: 'linear-gradient(135deg, rgba(248,113,113,0.15), rgba(248,113,113,0.05))', iconBg: 'rgba(248,113,113,0.2)', color: '#f87171', change: '-1', positive: true },
    ];

    const tendersByMonth = {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [{
            label: 'Tenders',
            data: [3, 5, 4, 6, 4, 3, 5, 2],
            backgroundColor: 'rgba(99, 102, 241, 0.6)',
            borderColor: '#6366f1',
            borderWidth: 2,
            borderRadius: 6,
        }, {
            label: 'Bids',
            data: [18, 28, 22, 35, 27, 15, 25, 12],
            backgroundColor: 'rgba(52, 211, 153, 0.6)',
            borderColor: '#34d399',
            borderWidth: 2,
            borderRadius: 6,
        }],
    };

    const savingsTrend = {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [{
            label: 'Savings %',
            data: [5.2, 7.8, 6.5, 9.1, 8.3, 7.2, 8.8, 6.9],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#6366f1',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 4,
        }],
    };

    const statusDoughnut = {
        labels: ['Draft', 'Published', 'Active', 'Evaluation', 'Awarded', 'Closed'],
        datasets: [{
            data: [2, 2, 2, 3, 2, 1],
            backgroundColor: ['#64748b', '#38bdf8', '#34d399', '#fbbf24', '#818cf8', '#475569'],
            borderWidth: 0,
            spacing: 3,
            borderRadius: 4,
        }],
    };

    return (
        <div className="dashboard-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
                    <p className="page-subtitle">Here's what's happening with your tender portfolio</p>
                </div>
                <Link to="/tenders" className="btn btn-primary">
                    <HiOutlineDocumentText /> View All Tenders
                </Link>
            </div>

            <div className="kpi-grid">
                {kpis.map((kpi, i) => (
                    <div key={i} className="kpi-card animate-fade" style={{ background: kpi.bg, animationDelay: `${i * 0.05}s` }}>
                        <div className="kpi-icon" style={{ background: kpi.iconBg, color: kpi.color }}>{kpi.icon}</div>
                        <div className="kpi-value" style={{ color: kpi.color }}>{kpi.value}</div>
                        <div className="kpi-label">{kpi.label}</div>
                        <div className={`kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
                            {kpi.positive ? <HiOutlineArrowSmUp /> : <HiOutlineArrowSmDown />} {kpi.change}
                        </div>
                    </div>
                ))}
            </div>

            <div className="dashboard-charts">
                <div className="chart-container">
                    <div className="chart-title">
                        <div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineTrendingUp /></div>
                        Tender & Bid Activity
                    </div>
                    <div style={{ height: 280 }}>
                        <Bar data={tendersByMonth} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { display: true, labels: { color: '#94a3b8', font: { family: 'Inter', size: 12 }, usePointStyle: true, padding: 20 } } } }} />
                    </div>
                </div>

                <div className="chart-container">
                    <div className="chart-title">
                        <div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineCurrencyRupee /></div>
                        Cost Savings Trend (%)
                    </div>
                    <div style={{ height: 280 }}>
                        <Line data={savingsTrend} options={chartOptions} />
                    </div>
                </div>

                <div className="chart-container">
                    <div className="chart-title">
                        <div className="icon" style={{ background: 'rgba(251,191,36,0.15)', color: '#fbbf24' }}><HiOutlineDocumentText /></div>
                        Tender Status Distribution
                    </div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Doughnut data={statusDoughnut} options={{ ...chartOptions, scales: {}, cutout: '65%', plugins: { ...chartOptions.plugins, legend: { display: true, position: 'right', labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, usePointStyle: true, padding: 12 } } } }} />
                    </div>
                </div>
            </div>

            <div className="dashboard-bottom">
                <div className="glass-card recent-tenders">
                    <div className="section-header">
                        <h3>Recent Tenders</h3>
                        <Link to="/tenders" className="view-all">View All <HiOutlineChevronRight /></Link>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Tender ID</th>
                                <th>Title</th>
                                <th>Status</th>
                                <th>Value</th>
                                <th>Bidders</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentTenders.map(t => (
                                <tr key={t.id}>
                                    <td><strong>{t.id}</strong></td>
                                    <td style={{ maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</td>
                                    <td><span className={`badge badge-${t.status}`}>{t.status}</span></td>
                                    <td>{formatCurrency(t.estimatedCost)}</td>
                                    <td>{t.bidders}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="glass-card recent-activity">
                    <div className="section-header">
                        <h3>Recent Activity</h3>
                        <Link to="/audit-trail" className="view-all">View All <HiOutlineChevronRight /></Link>
                    </div>
                    <div className="timeline">
                        {mockAuditLogs.slice(0, 6).map(log => (
                            <div key={log.id} className="timeline-item">
                                <div className="timeline-time">{log.timestamp}</div>
                                <div className="timeline-content">
                                    <strong>{log.action}</strong> — {log.details}
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{log.user}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
