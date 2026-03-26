import { useState } from 'react';
import { mockVendors } from '../data/mockData';
import { HiOutlineUserGroup, HiOutlineSearch, HiOutlineStar, HiOutlineExclamation, HiOutlineBan } from 'react-icons/hi';

export default function VendorManagement() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filtered = mockVendors.filter(v => {
        const matchSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'all' || v.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <HiOutlineStar key={i} style={{ color: i <= Math.floor(rating) ? '#fbbf24' : 'var(--text-muted)', fill: i <= Math.floor(rating) ? '#fbbf24' : 'none', fontSize: 14 }} />
            );
        }
        return stars;
    };

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Vendor Management</h1>
                    <p className="page-subtitle">Directory of registered vendors with performance ratings</p>
                </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 24 }}>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(99,102,241,0.03))' }}>
                    <div className="kpi-icon" style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}><HiOutlineUserGroup /></div>
                    <div className="kpi-value" style={{ color: '#818cf8' }}>{mockVendors.length}</div>
                    <div className="kpi-label">Total Vendors</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.12), rgba(52,211,153,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#34d399' }}>{mockVendors.filter(v => v.status === 'active').length}</div>
                    <div className="kpi-label">Active</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#fbbf24' }}>{mockVendors.filter(v => v.status === 'suspended').length}</div>
                    <div className="kpi-label">Suspended</div>
                </div>
                <div className="kpi-card" style={{ background: 'linear-gradient(135deg, rgba(248,113,113,0.12), rgba(248,113,113,0.03))' }}>
                    <div className="kpi-value" style={{ color: '#f87171' }}>{mockVendors.filter(v => v.blacklisted).length}</div>
                    <div className="kpi-label">Blacklisted</div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 16, marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
                    <HiOutlineSearch className="search-icon" />
                    <input placeholder="Search vendors..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                </div>
                <select className="form-select" style={{ width: 150 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                    <option value="blacklisted">Blacklisted</option>
                </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
                {filtered.map(v => (
                    <div key={v.id} className="glass-card" style={{ padding: 20, borderLeft: `4px solid ${v.blacklisted ? '#f87171' : v.status === 'suspended' ? '#fbbf24' : '#34d399'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                    <h3 style={{ fontSize: 15, fontWeight: 700 }}>{v.name}</h3>
                                    {v.blacklisted && <HiOutlineBan style={{ color: '#f87171' }} />}
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.id} • {v.type} • {v.city}</div>
                            </div>
                            <span className={`badge badge-${v.blacklisted ? 'rejected' : v.status === 'suspended' ? 'evaluation' : 'active'}`}>{v.blacklisted ? 'blacklisted' : v.status}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
                            {renderStars(v.rating)}
                            <span style={{ fontSize: 13, fontWeight: 600, marginLeft: 4 }}>{v.rating}</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                            <div style={{ textAlign: 'center', padding: '8px', background: 'var(--bg-glass)', borderRadius: 'var(--border-radius-sm)' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: '#818cf8' }}>{v.tenders}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Tenders</div>
                            </div>
                            <div style={{ textAlign: 'center', padding: '8px', background: 'var(--bg-glass)', borderRadius: 'var(--border-radius-sm)' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: '#34d399' }}>{v.wins}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Wins</div>
                            </div>
                            <div style={{ textAlign: 'center', padding: '8px', background: 'var(--bg-glass)', borderRadius: 'var(--border-radius-sm)' }}>
                                <div style={{ fontSize: 16, fontWeight: 800, color: v.compliance >= 90 ? '#34d399' : v.compliance >= 75 ? '#fbbf24' : '#f87171' }}>{v.compliance}%</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Compliance</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
