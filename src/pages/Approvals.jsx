import { mockTenders } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';
import { HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineClock, HiOutlineExclamation } from 'react-icons/hi';

const approvalItems = [
    { id: 1, tenderId: 'TND-2024-010', title: 'Bridge Construction over River Mula-Mutha', type: 'Financial Approval', requestedBy: 'Procurement Head', requestDate: '2025-01-02', amount: 250000000, status: 'pending', urgency: 'high', notes: 'Requires Commissioner-level financial sanction for projects above ₹20 Cr' },
    { id: 2, tenderId: 'TND-2024-006', title: 'Medical Equipment Procurement - CT Scanner & MRI', type: 'Award Approval', requestedBy: 'Evaluation Committee', requestDate: '2025-01-08', amount: 52000000, status: 'pending', urgency: 'medium', notes: 'L1 vendor MediEquip India recommended. Technical score: 95/100' },
    { id: 3, tenderId: 'TND-2024-002', title: 'Supply of IT Equipment for Government Schools', type: 'Evaluation Approval', requestedBy: 'Dr. Amit Kulkarni', requestDate: '2024-12-15', amount: 12500000, status: 'pending', urgency: 'medium', notes: 'Technical evaluation complete. 9 out of 12 vendors qualified.' },
    { id: 4, tenderId: 'TND-2024-001', title: 'Construction of District Hospital Building - Phase II', type: 'Extension Approval', requestedBy: 'Contractor', requestDate: '2024-11-20', amount: null, status: 'approved', urgency: 'low', notes: 'Timeline extension of 45 days approved due to monsoon delay' },
    { id: 5, tenderId: 'TND-2024-005', title: 'Solar Panel Installation on Government Buildings', type: 'Milestone Payment', requestedBy: 'Finance Dept', requestDate: '2025-01-18', amount: 9450000, status: 'approved', urgency: 'medium', notes: '30% milestone payment released after stage inspection' },
];

export default function Approvals() {
    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Approval Workflow</h1>
                    <p className="page-subtitle">Review and approve pending decisions</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.03))' }}>
                    <div className="kpi-icon" style={{ background: 'rgba(251,191,36,0.2)', color: '#fbbf24' }}><HiOutlineClock /></div>
                    <div className="kpi-value" style={{ color: '#fbbf24' }}>3</div>
                    <div className="kpi-label">Pending</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.12), rgba(52,211,153,0.03))' }}>
                    <div className="kpi-icon" style={{ background: 'rgba(52,211,153,0.2)', color: '#34d399' }}><HiOutlineCheckCircle /></div>
                    <div className="kpi-value" style={{ color: '#34d399' }}>2</div>
                    <div className="kpi-label">Approved</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(248,113,113,0.12), rgba(248,113,113,0.03))' }}>
                    <div className="kpi-icon" style={{ background: 'rgba(248,113,113,0.2)', color: '#f87171' }}><HiOutlineXCircle /></div>
                    <div className="kpi-value" style={{ color: '#f87171' }}>0</div>
                    <div className="kpi-label">Rejected</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(99,102,241,0.03))' }}>
                    <div className="kpi-icon" style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}><HiOutlineExclamation /></div>
                    <div className="kpi-value" style={{ color: '#818cf8' }}>1</div>
                    <div className="kpi-label">Urgent</div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {approvalItems.map(item => (
                    <div key={item.id} className="glass-card" style={{ padding: 24, borderLeft: `4px solid ${item.status === 'pending' ? (item.urgency === 'high' ? '#f87171' : '#fbbf24') : '#34d399'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                            <div style={{ flex: 1, minWidth: 300 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                                    <span className={`badge badge-${item.status}`}>{item.status}</span>
                                    <span className={`badge badge-${item.urgency}`}>{item.urgency}</span>
                                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.type}</span>
                                </div>
                                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{item.title}</h3>
                                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{item.tenderId} • Requested by {item.requestedBy} on {formatDate(item.requestDate)}</p>
                                <p style={{ fontSize: 13, color: 'var(--text-secondary)', background: 'var(--bg-glass)', padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', display: 'inline-block' }}>📝 {item.notes}</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
                                {item.amount && <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary-300)' }}>{formatCurrency(item.amount)}</div>}
                                {item.status === 'pending' && (
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button className="btn btn-success btn-sm"><HiOutlineCheckCircle /> Approve</button>
                                        <button className="btn btn-danger btn-sm"><HiOutlineXCircle /> Reject</button>
                                    </div>
                                )}
                                {item.status === 'approved' && (
                                    <span style={{ fontSize: 13, color: '#34d399', fontWeight: 600 }}>✓ Approved</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
