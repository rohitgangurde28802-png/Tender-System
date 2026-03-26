import { useState } from 'react';
import { mockTenders } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import {
    HiOutlineSearch, HiOutlinePlus, HiOutlineFilter, HiOutlineEye,
    HiOutlineDownload, HiOutlineDotsVertical,
} from 'react-icons/hi';

export default function TenderList() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const categories = [...new Set(mockTenders.map(t => t.category))];
    const statuses = [...new Set(mockTenders.map(t => t.status))];

    const filtered = mockTenders.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            t.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
        const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
        return matchesSearch && matchesStatus && matchesCategory;
    });

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Tender Management</h1>
                    <p className="page-subtitle">Manage and track all procurement tenders</p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-secondary"><HiOutlineDownload /> Export</button>
                    <Link to="/tenders/create" className="btn btn-primary"><HiOutlinePlus /> New Tender</Link>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 20, marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                    <div className="search-box" style={{ flex: 1, minWidth: 250 }}>
                        <HiOutlineSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search tenders by title or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select className="form-select" style={{ width: 160 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                        <option value="all">All Status</option>
                        {statuses.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                    <select className="form-select" style={{ width: 180 }} value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                        <option value="all">All Categories</option>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{filtered.length} tenders found</span>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Tender ID</th>
                                <th>Title</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Est. Cost</th>
                                <th>Deadline</th>
                                <th>Bidders</th>
                                <th>Progress</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(t => (
                                <tr key={t.id}>
                                    <td><strong style={{ color: 'var(--primary-400)' }}>{t.id}</strong></td>
                                    <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={t.title}>{t.title}</td>
                                    <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t.department}</td>
                                    <td><span className={`badge badge-${t.status}`}>{t.status}</span></td>
                                    <td>{formatCurrency(t.estimatedCost)}</td>
                                    <td style={{ fontSize: 13 }}>{formatDate(t.submissionDeadline)}</td>
                                    <td style={{ textAlign: 'center' }}>{t.bidders}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div className="progress-bar" style={{ width: 80 }}>
                                                <div className={`progress-fill ${t.progress > 70 ? 'success' : t.progress > 40 ? 'primary' : 'warning'}`} style={{ width: `${t.progress}%` }} />
                                            </div>
                                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.progress}%</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            <Link to={`/tenders/${t.id}`} className="btn btn-icon btn-secondary" title="View Details"><HiOutlineEye /></Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
