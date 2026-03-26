import { mockTenders, dashboardStats, monthlyTrends, categoryBreakdown, mockVendors } from '../../data/mockData';
import { formatCurrency } from '../../utils/helpers';
import {
    HiOutlineTrendingUp, HiOutlineClock, HiOutlineCurrencyRupee,
    HiOutlineUserGroup, HiOutlineShieldCheck, HiOutlineArrowSmUp,
} from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const opts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, usePointStyle: true, padding: 16 } }, tooltip: { backgroundColor: '#1a1a2e', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, padding: 12, cornerRadius: 8, titleFont: { family: 'Inter' }, bodyFont: { family: 'Inter' } } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } } },
};

export default function ExecutiveDashboard() {
    const pipelineData = {
        labels: ['Draft', 'Published', 'Bid Phase', 'Evaluation', 'Approval', 'Awarded', 'Closed'],
        datasets: [{ data: [2, 2, 2, 3, 1, 2, 1], backgroundColor: ['#64748b', '#38bdf8', '#34d399', '#fbbf24', '#f59e0b', '#818cf8', '#475569'], borderWidth: 0, borderRadius: 6 }],
    };

    const processingTimeTrend = {
        labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025'],
        datasets: [
            { label: 'Avg Days', data: [52, 48, 45, 42, 38], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4, pointRadius: 5, pointBackgroundColor: '#6366f1' },
            { label: 'Target', data: [45, 45, 40, 40, 35], borderColor: '#34d399', borderDash: [5, 5], pointRadius: 0, fill: false },
        ],
    };

    const savingsByCategory = {
        labels: categoryBreakdown.map(c => c.name),
        datasets: [{ data: categoryBreakdown.map(c => c.value / 1000000), backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#0ea5e9', '#ec4899', '#8b5cf6', '#14b8a6'], borderWidth: 0, spacing: 3, borderRadius: 4 }],
    };

    const costSavingsData = {
        labels: ['TND-001', 'TND-005', 'TND-008', 'TND-010'],
        datasets: [
            { label: 'Estimated', data: [45, 35, 22, 250], backgroundColor: 'rgba(99,102,241,0.5)', borderRadius: 6 },
            { label: 'Awarded', data: [42.35, 31.5, 19.8, 245], backgroundColor: 'rgba(52,211,153,0.6)', borderRadius: 6 },
        ],
    };

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Executive Dashboard</h1>
                    <p className="page-subtitle">Strategic overview of procurement performance</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { label: 'Total Tender Value', value: formatCurrency(dashboardStats.totalValue), icon: <HiOutlineCurrencyRupee />, color: '#818cf8', bg: 'rgba(99,102,241,0.15)', change: '+₹12 Cr' },
                    { label: 'Avg Processing Time', value: `${dashboardStats.avgProcessingDays} days`, icon: <HiOutlineClock />, color: '#34d399', bg: 'rgba(52,211,153,0.15)', change: '-5 days' },
                    { label: 'Vendor Pool', value: mockVendors.filter(v => v.status === 'active').length, icon: <HiOutlineUserGroup />, color: '#fbbf24', bg: 'rgba(251,191,36,0.15)', change: '+3' },
                    { label: 'Overall Compliance', value: `${dashboardStats.complianceRate}%`, icon: <HiOutlineShieldCheck />, color: '#2dd4bf', bg: 'rgba(45,212,191,0.15)', change: '+2.1%' },
                ].map((k, i) => (
                    <div key={i} className="kpi-card" style={{ background: `linear-gradient(135deg, ${k.bg}, transparent)` }}>
                        <div className="kpi-icon" style={{ background: k.bg, color: k.color }}>{k.icon}</div>
                        <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
                        <div className="kpi-label">{k.label}</div>
                        <div className="kpi-change positive"><HiOutlineArrowSmUp /> {k.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineTrendingUp /></div>Processing Time Trend</div>
                    <div style={{ height: 280 }}><Line data={processingTimeTrend} options={opts} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineCurrencyRupee /></div>Cost Savings Analysis (₹ Cr)</div>
                    <div style={{ height: 280 }}><Bar data={costSavingsData} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: true, ...opts.plugins.legend } } }} /></div>
                </div>
            </div>

            <div className="grid-2">
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(251,191,36,0.15)', color: '#fbbf24' }}><HiOutlineTrendingUp /></div>Tender Pipeline</div>
                    <div style={{ height: 280 }}><Bar data={pipelineData} options={{ ...opts, indexAxis: 'y', plugins: { ...opts.plugins, legend: { display: false } } }} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(236,72,153,0.15)', color: '#f472b6' }}><HiOutlineCurrencyRupee /></div>Value by Category (₹ M)</div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Doughnut data={savingsByCategory} options={{ ...opts, scales: {}, cutout: '60%' }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
