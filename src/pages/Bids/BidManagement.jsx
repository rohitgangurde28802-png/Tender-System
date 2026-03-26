import { useState } from 'react';
import { mockBids, mockTenders } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { HiOutlineClipboardList, HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi';

export default function BidManagement() {
    const [filterStatus, setFilterStatus] = useState('all');
    const statuses = [...new Set(mockBids.map(b => b.status))];

    const filtered = filterStatus === 'all' ? mockBids : mockBids.filter(b => b.status === filterStatus);

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Bid Management</h1>
                    <p className="page-subtitle">Track and compare all submitted bids</p>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 16, marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
                    <HiOutlineSearch className="search-icon" />
                    <input placeholder="Search bids..." />
                </div>
                <select className="form-select" style={{ width: 160 }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                    <option value="all">All Status</option>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>

            <div className="grid-3" style={{ marginBottom: 24 }}>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(99,102,241,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#818cf8' }}>{mockBids.length}</div>
                    <div className="kpi-label">Total Bids</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.12), rgba(52,211,153,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#34d399' }}>{mockBids.filter(b => b.status === 'awarded').length}</div>
                    <div className="kpi-label">Awarded</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#fbbf24' }}>{mockBids.filter(b => b.status === 'under-review').length}</div>
                    <div className="kpi-label">Under Review</div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Bid ID</th>
                                <th>Tender</th>
                                <th>Vendor</th>
                                <th>Technical Score</th>
                                <th>Financial Quote</th>
                                <th>Rank</th>
                                <th>Status</th>
                                <th>Submitted</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(b => {
                                const tender = mockTenders.find(t => t.id === b.tenderId);
                                return (
                                    <tr key={b.id}>
                                        <td><strong style={{ color: 'var(--primary-400)' }}>{b.id}</strong></td>
                                        <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={tender?.title}>{tender?.title || b.tenderId}</td>
                                        <td style={{ fontWeight: 500 }}>{b.vendorName}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                <div className="progress-bar" style={{ width: 60 }}>
                                                    <div className={`progress-fill ${b.technicalScore >= 90 ? 'success' : 'primary'}`} style={{ width: `${b.technicalScore}%` }} />
                                                </div>
                                                <span style={{ fontWeight: 700, fontSize: 13 }}>{b.technicalScore}/100</span>
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{formatCurrency(b.financialQuote)}</td>
                                        <td>{b.rank ? <span className={`badge ${b.rank === 'L1' ? 'badge-approved' : 'badge-evaluation'}`}>{b.rank}</span> : '—'}</td>
                                        <td><span className={`badge badge-${b.status === 'awarded' ? 'awarded' : b.status === 'shortlisted' ? 'active' : b.status === 'under-review' ? 'evaluation' : 'draft'}`}>{b.status}</span></td>
                                        <td style={{ fontSize: 13 }}>{formatDate(b.submittedDate)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
