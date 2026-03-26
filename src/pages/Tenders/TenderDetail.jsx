import { useParams, Link } from 'react-router-dom';
import { mockTenders, mockBids, mockAuditLogs } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { useState } from 'react';
import {
    HiOutlineArrowLeft, HiOutlineDocumentText, HiOutlineClock,
    HiOutlineUserGroup, HiOutlineCurrencyRupee, HiOutlineShieldCheck,
    HiOutlineCheckCircle, HiOutlineExclamationCircle,
} from 'react-icons/hi';

const stages = ['Draft', 'Publication', 'Bid Submission', 'Technical Evaluation', 'Financial Evaluation', 'Approval Pending', 'Contract Execution', 'Performance Monitoring', 'Closed & Archived'];

export default function TenderDetail() {
    const { id } = useParams();
    const tender = mockTenders.find(t => t.id === id) || mockTenders[0];
    const bids = mockBids.filter(b => b.tenderId === tender.id);
    const logs = mockAuditLogs.filter(l => l.entity === tender.id || l.entity?.startsWith('BID'));
    const [activeTab, setActiveTab] = useState('overview');

    const currentStageIndex = stages.indexOf(tender.stage);

    return (
        <div className="animate-fade">
            <div style={{ marginBottom: 20 }}>
                <Link to="/tenders" className="btn btn-secondary btn-sm" style={{ marginBottom: 16 }}>
                    <HiOutlineArrowLeft /> Back to Tenders
                </Link>
                <div className="page-header">
                    <div>
                        <h1 className="page-title">{tender.title}</h1>
                        <p className="page-subtitle">{tender.id} • {tender.department} • {tender.category}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span className={`badge badge-${tender.status}`} style={{ fontSize: 14, padding: '6px 16px' }}>{tender.status.toUpperCase()}</span>
                        <span className={`badge badge-${tender.priority}`}>{tender.priority} priority</span>
                    </div>
                </div>
            </div>

            {/* Workflow Steps */}
            <div className="glass-card" style={{ padding: 20, marginBottom: 20, overflowX: 'auto' }}>
                <div className="workflow-steps">
                    {stages.map((stage, i) => (
                        <div key={stage} style={{ display: 'flex', alignItems: 'center' }}>
                            <div className={`workflow-step ${i < currentStageIndex ? 'completed' : i === currentStageIndex ? 'active' : 'pending'}`}>
                                {i < currentStageIndex ? <HiOutlineCheckCircle /> : i === currentStageIndex ? <HiOutlineExclamationCircle /> : <span style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--text-muted)', display: 'inline-block' }} />}
                                {stage}
                            </div>
                            {i < stages.length - 1 && <div className={`workflow-connector ${i < currentStageIndex ? 'done' : ''}`} />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                {['overview', 'bids', 'documents', 'timeline'].map(tab => (
                    <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <div className="grid-3" style={{ gap: 20 }}>
                    <div className="glass-card" style={{ padding: 24 }}>
                        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-secondary)' }}>TENDER INFORMATION</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <InfoRow icon={<HiOutlineDocumentText />} label="Description" value={tender.description} />
                            <InfoRow icon={<HiOutlineCurrencyRupee />} label="Estimated Cost" value={formatCurrency(tender.estimatedCost)} />
                            {tender.awardedAmount && <InfoRow icon={<HiOutlineCurrencyRupee />} label="Awarded Amount" value={formatCurrency(tender.awardedAmount)} />}
                            <InfoRow icon={<HiOutlineClock />} label="Published" value={formatDate(tender.publishDate)} />
                            <InfoRow icon={<HiOutlineClock />} label="Submission Deadline" value={formatDate(tender.submissionDeadline)} />
                            {tender.awardDate && <InfoRow icon={<HiOutlineClock />} label="Award Date" value={formatDate(tender.awardDate)} />}
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: 24 }}>
                        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-secondary)' }}>STATISTICS</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <StatBox icon={<HiOutlineUserGroup />} label="Total Bidders" value={tender.bidders} color="#818cf8" />
                            {tender.technicalPassCount != null && <StatBox icon={<HiOutlineCheckCircle />} label="Technical Pass" value={tender.technicalPassCount} color="#34d399" />}
                            {tender.evaluationScore && <StatBox icon={<HiOutlineShieldCheck />} label="Eval Score" value={`${tender.evaluationScore}%`} color="#fbbf24" />}
                            {tender.complianceScore && <StatBox icon={<HiOutlineShieldCheck />} label="Compliance" value={`${tender.complianceScore}%`} color="#2dd4bf" />}
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: 24 }}>
                        <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-secondary)' }}>PROGRESS</h3>
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 16px' }}>
                                <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                                    <circle cx="50" cy="50" r="42" fill="none" stroke={tender.progress > 70 ? '#34d399' : tender.progress > 40 ? '#6366f1' : '#fbbf24'}
                                        strokeWidth="8" strokeLinecap="round" strokeDasharray={`${tender.progress * 2.64} 264`} />
                                </svg>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800 }}>{tender.progress}%</div>
                            </div>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{tender.stage}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Current Stage</div>
                        </div>
                        {tender.awardedAmount && tender.estimatedCost && (
                            <div style={{ marginTop: 16, padding: '16px', background: 'rgba(52,211,153,0.1)', borderRadius: 'var(--border-radius)', textAlign: 'center' }}>
                                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Cost Savings</div>
                                <div style={{ fontSize: 22, fontWeight: 800, color: '#34d399' }}>
                                    {((1 - tender.awardedAmount / tender.estimatedCost) * 100).toFixed(1)}%
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{formatCurrency(tender.estimatedCost - tender.awardedAmount)} saved</div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'bids' && (
                <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                    {bids.length > 0 ? (
                        <div style={{ overflowX: 'auto' }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Bid ID</th>
                                        <th>Vendor</th>
                                        <th>Technical Score</th>
                                        <th>Financial Quote</th>
                                        <th>Rank</th>
                                        <th>Status</th>
                                        <th>Submitted</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bids.map(b => (
                                        <tr key={b.id}>
                                            <td><strong>{b.id}</strong></td>
                                            <td>{b.vendorName}</td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                    <div className="progress-bar" style={{ width: 60 }}>
                                                        <div className={`progress-fill ${b.technicalScore >= 90 ? 'success' : b.technicalScore >= 80 ? 'primary' : 'warning'}`} style={{ width: `${b.technicalScore}%` }} />
                                                    </div>
                                                    <span style={{ fontWeight: 600 }}>{b.technicalScore}</span>
                                                </div>
                                            </td>
                                            <td style={{ fontWeight: 600 }}>{formatCurrency(b.financialQuote)}</td>
                                            <td>{b.rank ? <span className={`badge ${b.rank === 'L1' ? 'badge-approved' : 'badge-evaluation'}`}>{b.rank}</span> : '—'}</td>
                                            <td><span className={`badge badge-${b.status === 'awarded' ? 'awarded' : b.status === 'shortlisted' ? 'active' : 'evaluation'}`}>{b.status}</span></td>
                                            <td style={{ fontSize: 13 }}>{formatDate(b.submittedDate)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-muted)' }}>
                            <HiOutlineDocumentText style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }} />
                            <p>No bids submitted yet</p>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'documents' && (
                <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
                    <HiOutlineDocumentText style={{ fontSize: 48, color: 'var(--text-muted)', marginBottom: 12 }} />
                    <h3 style={{ marginBottom: 8 }}>Document Repository</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Upload and manage tender-related documents with version control</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                        {['Tender Notice.pdf', 'DPR.pdf', 'BOQ.xlsx', 'Technical Specs.docx', 'Terms & Conditions.pdf'].map(doc => (
                            <div key={doc} style={{ padding: '12px 20px', background: 'var(--bg-glass)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                                <HiOutlineDocumentText /> {doc}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'timeline' && (
                <div className="glass-card" style={{ padding: 24 }}>
                    <div className="timeline">
                        {logs.slice(0, 8).map(log => (
                            <div key={log.id} className="timeline-item">
                                <div className="timeline-time">{log.timestamp}</div>
                                <div className="timeline-content">
                                    <strong>{log.action}</strong> — {log.details}
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>by {log.user}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function InfoRow({ icon, label, value }) {
    return (
        <div style={{ display: 'flex', gap: 10, fontSize: 14 }}>
            <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{icon}</span>
            <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
                <div>{value || 'N/A'}</div>
            </div>
        </div>
    );
}

function StatBox({ icon, label, value, color }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 'var(--border-radius)', background: `${color}20`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{icon}</div>
            <div>
                <div style={{ fontSize: 22, fontWeight: 800, color }}>{value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
            </div>
        </div>
    );
}
