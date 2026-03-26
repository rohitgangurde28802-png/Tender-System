import { formatCurrency } from '../../utils/helpers';
import { HiOutlineCurrencyRupee, HiOutlineTrendingUp, HiOutlineTrendingDown, HiOutlineArrowSmUp, HiOutlineArrowSmDown } from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const opts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, usePointStyle: true } }, tooltip: { backgroundColor: '#1a1a2e', padding: 12, cornerRadius: 8 } },
    scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b' } } },
};

export default function FinanceDashboard() {
    const budgetData = {
        labels: ['Civil', 'IT', 'Medical', 'Energy', 'Transport', 'Waste Mgmt'],
        datasets: [
            { label: 'Budget Allocated', data: [450, 36, 55, 35, 5.5, 22], backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 6 },
            { label: 'Actual Spent', data: [423.5, 24, 52, 31.5, 0, 19.8], backgroundColor: 'rgba(52,211,153,0.6)', borderRadius: 6 },
        ],
    };

    const deviationData = {
        labels: ['Hospital', 'IT Equip', 'Road', 'Water AMC', 'Solar', 'CT/MRI', 'Bridge', 'Waste'],
        datasets: [{
            label: 'Deviation %',
            data: [-5.9, 0, 0, 0, -10.0, -5.5, -2.0, -10.0],
            backgroundColor: (ctx) => ctx.raw < 0 ? 'rgba(52,211,153,0.6)' : 'rgba(248,113,113,0.6)',
            borderRadius: 6,
        }],
    };

    const cashFlowData = {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [
            { label: 'Inflow', data: [120, 85, 150, 200, 95, 110, 180, 60], borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.1)', fill: true, tension: 0.4 },
            { label: 'Outflow', data: [90, 120, 80, 160, 140, 75, 130, 45], borderColor: '#f87171', backgroundColor: 'rgba(248,113,113,0.1)', fill: true, tension: 0.4 },
        ],
    };

    const paymentStatus = {
        labels: ['Released', 'Pending', 'Withheld', 'Advance'],
        datasets: [{ data: [65, 20, 8, 7], backgroundColor: ['#34d399', '#fbbf24', '#f87171', '#818cf8'], borderWidth: 0, spacing: 3, borderRadius: 4 }],
    };

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Finance Dashboard</h1>
                    <p className="page-subtitle">Budget compliance, cost deviations, and financial analytics</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { label: 'Total Budget', value: '₹65.97 Cr', color: '#818cf8', bg: 'rgba(99,102,241,0.15)', change: '+₹18 Cr', up: true },
                    { label: 'Total Spent', value: '₹55.21 Cr', color: '#34d399', bg: 'rgba(52,211,153,0.15)', change: '83.7%', up: true },
                    { label: 'Avg Savings', value: '8.2%', color: '#2dd4bf', bg: 'rgba(45,212,191,0.15)', change: '+1.2%', up: true },
                    { label: 'Pending Payments', value: '₹4.8 Cr', color: '#fbbf24', bg: 'rgba(251,191,36,0.15)', change: '-₹2 Cr', up: true },
                ].map((k, i) => (
                    <div key={i} className="kpi-card" style={{ background: `linear-gradient(135deg, ${k.bg}, transparent)` }}>
                        <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
                        <div className="kpi-label">{k.label}</div>
                        <div className={`kpi-change ${k.up ? 'positive' : 'negative'}`}>{k.up ? <HiOutlineArrowSmUp /> : <HiOutlineArrowSmDown />} {k.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineCurrencyRupee /></div>Budget vs Actual (₹ M)</div>
                    <div style={{ height: 300 }}><Bar data={budgetData} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: true, ...opts.plugins.legend } } }} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineTrendingDown /></div>Cost Deviation by Tender (%)</div>
                    <div style={{ height: 300 }}><Bar data={deviationData} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: false } } }} /></div>
                </div>
            </div>

            <div className="grid-2">
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(14,165,233,0.15)', color: '#38bdf8' }}><HiOutlineTrendingUp /></div>Cash Flow (₹ L)</div>
                    <div style={{ height: 280 }}><Line data={cashFlowData} options={{ ...opts, plugins: { ...opts.plugins, legend: { display: true, ...opts.plugins.legend } } }} /></div>
                </div>
                <div className="chart-container">
                    <div className="chart-title"><div className="icon" style={{ background: 'rgba(251,191,36,0.15)', color: '#fbbf24' }}><HiOutlineCurrencyRupee /></div>Payment Status Distribution</div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Doughnut data={paymentStatus} options={{ ...opts, scales: {}, cutout: '60%' }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
