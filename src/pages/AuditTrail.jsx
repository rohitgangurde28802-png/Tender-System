import { useState } from 'react';
import { mockAuditLogs } from '../data/mockData';
import { HiOutlineDocumentReport, HiOutlineSearch, HiOutlineFilter } from 'react-icons/hi';

const typeColors = { create: '#34d399', publish: '#38bdf8', submit: '#818cf8', evaluate: '#fbbf24', update: '#2dd4bf', award: '#a78bfa', alert: '#f87171', contract: '#f472b6', approve: '#34d399', upload: '#38bdf8', reject: '#f87171', review: '#fbbf24' };
const typeIcons = { create: '➕', publish: '📢', submit: '📤', evaluate: '⚖️', update: '✏️', award: '🏆', alert: '🚨', contract: '📄', approve: '✅', upload: '📎', reject: '❌', review: '🔍' };

export default function AuditTrail() {
    const [filterType, setFilterType] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const types = [...new Set(mockAuditLogs.map(l => l.type))];

    const filtered = mockAuditLogs.filter(l => {
        const matchType = filterType === 'all' || l.type === filterType;
        const matchSearch = l.action.toLowerCase().includes(searchTerm.toLowerCase()) || l.details.toLowerCase().includes(searchTerm.toLowerCase()) || l.user.toLowerCase().includes(searchTerm.toLowerCase());
        return matchType && matchSearch;
    });

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Audit Trail</h1>
                    <p className="page-subtitle">Complete decision traceability and activity log</p>
                </div>
                <button className="btn btn-secondary"><HiOutlineDocumentReport /> Export Log</button>
            </div>

            <div className="glass-card" style={{ padding: 16, marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
                    <HiOutlineSearch className="search-icon" />
                    <input placeholder="Search audit trail..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                </div>
                <select className="form-select" style={{ width: 160 }} value={filterType} onChange={e => setFilterType(e.target.value)}>
                    <option value="all">All Actions</option>
                    {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', alignSelf: 'center' }}>{filtered.length} entries</span>
            </div>

            <div className="glass-card" style={{ padding: 24 }}>
                <div className="timeline">
                    {filtered.map(log => (
                        <div key={log.id} className="timeline-item">
                            <div className="timeline-time">{log.timestamp}</div>
                            <div className="timeline-content">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                                    <span style={{ fontSize: 16 }}>{typeIcons[log.type]}</span>
                                    <strong>{log.action}</strong>
                                    <span className="badge" style={{ background: `${typeColors[log.type]}20`, color: typeColors[log.type] }}>{log.type}</span>
                                </div>
                                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>{log.details}</div>
                                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
                                    <span>👤 {log.user}</span>
                                    <span>📋 {log.entity}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
