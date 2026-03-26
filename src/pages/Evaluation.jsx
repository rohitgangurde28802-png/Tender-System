import { useState } from 'react';
import { mockBids, mockTenders } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';
import { HiOutlineScale, HiOutlineCheckCircle, HiOutlineXCircle } from 'react-icons/hi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Bar, Radar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const evaluationCriteria = [
    { name: 'Technical Capability', weight: 25 },
    { name: 'Past Experience', weight: 20 },
    { name: 'Financial Strength', weight: 15 },
    { name: 'Quality Standards', weight: 15 },
    { name: 'Timeline Commitment', weight: 10 },
    { name: 'Resource Availability', weight: 15 },
];

export default function Evaluation() {
    const [selectedTender, setSelectedTender] = useState('TND-2024-001');
    const tenderBids = mockBids.filter(b => b.tenderId === selectedTender);
    const tender = mockTenders.find(t => t.id === selectedTender);

    const vendorScores = tenderBids.map((b, i) => ({
        ...b,
        criteria: evaluationCriteria.map(c => ({
            ...c,
            score: Math.floor(Math.random() * 25 + 70 + (i === 0 ? 5 : 0)),
        })),
    }));

    const radarData = {
        labels: evaluationCriteria.map(c => c.name),
        datasets: vendorScores.map((v, i) => ({
            label: v.vendorName.split(' ')[0],
            data: v.criteria.map(c => c.score),
            borderColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444'][i],
            backgroundColor: [`rgba(99,102,241,0.1)`, `rgba(16,185,129,0.1)`, `rgba(245,158,11,0.1)`, `rgba(239,68,68,0.1)`][i],
            borderWidth: 2,
            pointRadius: 4,
        })),
    };

    const comparisonData = {
        labels: tenderBids.map(b => b.vendorName.split(' ').slice(0, 2).join(' ')),
        datasets: [
            { label: 'Technical Score', data: tenderBids.map(b => b.technicalScore), backgroundColor: 'rgba(99,102,241,0.7)', borderRadius: 6 },
            { label: 'Financial Score', data: tenderBids.map(b => Math.floor(((tender?.estimatedCost || 50000000) / b.financialQuote) * 100)), backgroundColor: 'rgba(52,211,153,0.7)', borderRadius: 6 },
        ],
    };

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Technical & Financial Evaluation</h1>
                    <p className="page-subtitle">Comprehensive bid evaluation with scoring matrix</p>
                </div>
                <select className="form-select" style={{ width: 300 }} value={selectedTender} onChange={e => setSelectedTender(e.target.value)}>
                    {mockTenders.filter(t => mockBids.some(b => b.tenderId === t.id)).map(t => (
                        <option key={t.id} value={t.id}>{t.id} — {t.title.substring(0, 40)}...</option>
                    ))}
                </select>
            </div>

            {tender && (
                <div className="glass-card" style={{ padding: 20, marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                        <div><strong>{tender.title}</strong><br /><span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{tender.department} • {tender.category}</span></div>
                        <div style={{ display: 'flex', gap: 20 }}>
                            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 20, fontWeight: 800, color: '#818cf8' }}>{tenderBids.length}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Bids</div></div>
                            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 20, fontWeight: 800, color: '#34d399' }}>{formatCurrency(tender.estimatedCost)}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Est. Cost</div></div>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid-2" style={{ marginBottom: 24 }}>
                <div className="chart-container">
                    <div className="chart-title">
                        <div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><HiOutlineScale /></div>
                        Technical vs Financial Comparison
                    </div>
                    <div style={{ height: 280 }}>
                        <Bar data={comparisonData} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter' } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { family: 'Inter' } } } }, plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter' }, usePointStyle: true } } } }} />
                    </div>
                </div>

                <div className="chart-container">
                    <div className="chart-title">
                        <div className="icon" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><HiOutlineScale /></div>
                        Multi-Criteria Radar Analysis
                    </div>
                    <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Radar data={radarData} options={{ responsive: true, maintainAspectRatio: false, scales: { r: { ticks: { color: '#64748b', backdropColor: 'transparent' }, grid: { color: 'rgba(255,255,255,0.06)' }, pointLabels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } } }, plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter' }, usePointStyle: true } } } }} />
                    </div>
                </div>
            </div>

            {/* Scoring Matrix */}
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>Detailed Scoring Matrix</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Criteria (Weight)</th>
                                {vendorScores.map(v => <th key={v.id}>{v.vendorName.split(' ').slice(0, 2).join(' ')}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {evaluationCriteria.map(c => (
                                <tr key={c.name}>
                                    <td><strong>{c.name}</strong> <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({c.weight}%)</span></td>
                                    {vendorScores.map(v => {
                                        const sc = v.criteria.find(x => x.name === c.name);
                                        return (
                                            <td key={v.id}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                    <div className="progress-bar" style={{ width: 50 }}>
                                                        <div className={`progress-fill ${sc.score >= 85 ? 'success' : sc.score >= 70 ? 'primary' : 'warning'}`} style={{ width: `${sc.score}%` }} />
                                                    </div>
                                                    <span style={{ fontWeight: 600, fontSize: 13 }}>{sc.score}</span>
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            <tr style={{ borderTop: '2px solid var(--border-color)' }}>
                                <td><strong style={{ color: 'var(--primary-400)' }}>TOTAL SCORE</strong></td>
                                {vendorScores.map(v => {
                                    const total = v.criteria.reduce((sum, c) => sum + (c.score * c.weight / 100), 0);
                                    return <td key={v.id}><strong style={{ fontSize: 18, color: total > 85 ? '#34d399' : '#818cf8' }}>{total.toFixed(1)}</strong></td>;
                                })}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
