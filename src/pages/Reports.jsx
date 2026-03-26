import { HiOutlineDocumentReport, HiOutlineDownload, HiOutlineEye, HiOutlineClock } from 'react-icons/hi';

const reports = [
    { id: 1, name: 'Current Process Gap Analysis', category: 'Analytical', desc: 'Identifies gaps in the current procurement workflow and recommends improvements', lastGenerated: '2025-02-15', format: 'PDF', size: '2.4 MB' },
    { id: 2, name: 'Bottleneck Identification Report', category: 'Analytical', desc: 'Stage-wise time analysis showing where delays occur in the tender lifecycle', lastGenerated: '2025-02-10', format: 'PDF', size: '1.8 MB' },
    { id: 3, name: 'Risk Assessment Report', category: 'Compliance', desc: 'Comprehensive risk scoring model for ongoing and upcoming tenders', lastGenerated: '2025-02-12', format: 'PDF', size: '3.1 MB' },
    { id: 4, name: 'Comparative Benchmarking', category: 'Analytical', desc: 'Performance comparison against industry standards and previous fiscal years', lastGenerated: '2025-01-30', format: 'Excel', size: '4.5 MB' },
    { id: 5, name: 'Delay Analysis Report', category: 'Performance', desc: 'Detailed analysis of delays at each stage with root cause identification', lastGenerated: '2025-02-20', format: 'PDF', size: '1.5 MB' },
    { id: 6, name: 'Vendor Participation Trends', category: 'Vendor', desc: 'Monthly vendor registration, bid submission patterns, and repeat vendor analysis', lastGenerated: '2025-02-18', format: 'Excel', size: '2.8 MB' },
    { id: 7, name: 'Cost Deviation Report', category: 'Finance', desc: 'Analysis of estimated vs actual costs with savings percentages by category', lastGenerated: '2025-02-19', format: 'PDF', size: '1.2 MB' },
    { id: 8, name: 'Compliance Audit Report', category: 'Compliance', desc: 'Checklist-based compliance scoring with detailed findings and recommendations', lastGenerated: '2025-02-22', format: 'PDF', size: '5.2 MB' },
    { id: 9, name: 'Vendor Performance Report', category: 'Vendor', desc: 'Performance-based rankings with delivery timelines and quality scores', lastGenerated: '2025-02-01', format: 'Excel', size: '3.0 MB' },
    { id: 10, name: 'Approval Delay Heatmap', category: 'Performance', desc: 'Visual heatmap showing approval delays by department and tender value range', lastGenerated: '2025-02-14', format: 'PDF', size: '1.9 MB' },
];

const categoryColors = { Analytical: '#818cf8', Compliance: '#34d399', Performance: '#fbbf24', Finance: '#38bdf8', Vendor: '#f472b6' };

export default function Reports() {
    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Reports Center</h1>
                    <p className="page-subtitle">Generate and download procurement analysis reports</p>
                </div>
                <button className="btn btn-primary"><HiOutlineDocumentReport /> Generate New Report</button>
            </div>

            <div className="tabs" style={{ marginBottom: 24 }}>
                {['All', 'Analytical', 'Compliance', 'Performance', 'Finance', 'Vendor'].map(tab => (
                    <button key={tab} className={`tab ${tab === 'All' ? 'active' : ''}`}>{tab}</button>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
                {reports.map(r => (
                    <div key={r.id} className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <span className="badge" style={{ background: `${categoryColors[r.category]}20`, color: categoryColors[r.category], marginBottom: 8, display: 'inline-block' }}>{r.category}</span>
                                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{r.name}</h3>
                            </div>
                            <span style={{ fontSize: 12, padding: '4px 10px', background: 'var(--bg-glass)', borderRadius: 'var(--border-radius-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>{r.format}</span>
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{r.desc}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <HiOutlineClock /> {r.lastGenerated} • {r.size}
                            </div>
                            <div style={{ display: 'flex', gap: 6 }}>
                                <button className="btn btn-sm btn-secondary"><HiOutlineEye /> View</button>
                                <button className="btn btn-sm btn-primary"><HiOutlineDownload /> Download</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
