import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineCheckCircle, HiOutlineUpload, HiOutlineCalendar, HiOutlineCurrencyRupee } from 'react-icons/hi';

const steps = ['Basic Information', 'Documents & Criteria', 'Timeline & Budget', 'Review & Publish'];

export default function TenderCreate() {
    const [currentStep, setCurrentStep] = useState(0);
    const [form, setForm] = useState({
        title: '', department: '', category: '', description: '', priority: 'medium',
        estimatedCost: '', submissionDeadline: '', evaluationCriteria: '',
    });

    const update = (field, value) => setForm({ ...form, [field]: value });

    return (
        <div className="animate-fade">
            <Link to="/tenders" className="btn btn-secondary btn-sm" style={{ marginBottom: 16 }}>
                <HiOutlineArrowLeft /> Back
            </Link>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Create New Tender</h1>
                    <p className="page-subtitle">Follow the wizard to create and publish a tender</p>
                </div>
            </div>

            {/* Step Indicator */}
            <div className="glass-card" style={{ padding: 20, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {steps.map((step, i) => (
                        <div key={step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{
                                    width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700,
                                    background: i <= currentStep ? 'var(--primary-500)' : 'var(--bg-glass)',
                                    color: i <= currentStep ? 'white' : 'var(--text-muted)',
                                    border: `2px solid ${i <= currentStep ? 'var(--primary-500)' : 'var(--border-color)'}`,
                                }}>
                                    {i < currentStep ? <HiOutlineCheckCircle /> : i + 1}
                                </div>
                                <span style={{ fontSize: 13, fontWeight: 600, color: i <= currentStep ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>{step}</span>
                            </div>
                            {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: i < currentStep ? 'var(--primary-500)' : 'var(--border-color)', margin: '0 16px' }} />}
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass-card" style={{ padding: 32 }}>
                {currentStep === 0 && (
                    <div className="animate-fade">
                        <h3 style={{ marginBottom: 24 }}>Basic Information</h3>
                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Tender Title *</label>
                                <input className="form-input" placeholder="Enter tender title" value={form.title} onChange={e => update('title', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Department *</label>
                                <select className="form-select" value={form.department} onChange={e => update('department', e.target.value)}>
                                    <option value="">Select Department</option>
                                    <option>Public Works Department</option>
                                    <option>Education Department</option>
                                    <option>Health Department</option>
                                    <option>IT Department</option>
                                    <option>Energy Department</option>
                                    <option>Transport Department</option>
                                    <option>Municipal Corporation</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <select className="form-select" value={form.category} onChange={e => update('category', e.target.value)}>
                                    <option value="">Select Category</option>
                                    <option>Civil Construction</option>
                                    <option>IT Equipment</option>
                                    <option>IT Services</option>
                                    <option>Medical Equipment</option>
                                    <option>Road Construction</option>
                                    <option>Renewable Energy</option>
                                    <option>Maintenance Services</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Priority</label>
                                <select className="form-select" value={form.priority} onChange={e => update('priority', e.target.value)}>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description *</label>
                            <textarea className="form-textarea" rows={4} placeholder="Detailed description of the tender requirements..." value={form.description} onChange={e => update('description', e.target.value)} />
                        </div>
                    </div>
                )}

                {currentStep === 1 && (
                    <div className="animate-fade">
                        <h3 style={{ marginBottom: 24 }}>Documents & Evaluation Criteria</h3>
                        <div className="form-group">
                            <label className="form-label">Upload Documents</label>
                            <div style={{ border: '2px dashed var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '40px', textAlign: 'center', cursor: 'pointer', transition: 'border-color var(--transition)' }}>
                                <HiOutlineUpload style={{ fontSize: 36, color: 'var(--text-muted)', marginBottom: 8 }} />
                                <p style={{ fontSize: 14, fontWeight: 600 }}>Drag & drop files here, or click to browse</p>
                                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>PDF, DOCX, XLSX up to 50MB each</p>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Evaluation Criteria</label>
                            <textarea className="form-textarea" rows={5} placeholder="Define evaluation criteria and weightage..." value={form.evaluationCriteria} onChange={e => update('evaluationCriteria', e.target.value)} />
                        </div>
                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Minimum Technical Score</label>
                                <input className="form-input" type="number" placeholder="e.g. 70" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">EMD Amount (₹)</label>
                                <input className="form-input" type="number" placeholder="Earnest Money Deposit" />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="animate-fade">
                        <h3 style={{ marginBottom: 24 }}>Timeline & Budget</h3>
                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label"><HiOutlineCalendar style={{ marginRight: 4 }} /> Publication Date</label>
                                <input className="form-input" type="date" />
                            </div>
                            <div className="form-group">
                                <label className="form-label"><HiOutlineCalendar style={{ marginRight: 4 }} /> Submission Deadline</label>
                                <input className="form-input" type="date" value={form.submissionDeadline} onChange={e => update('submissionDeadline', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label"><HiOutlineCalendar style={{ marginRight: 4 }} /> Technical Evaluation Start</label>
                                <input className="form-input" type="date" />
                            </div>
                            <div className="form-group">
                                <label className="form-label"><HiOutlineCalendar style={{ marginRight: 4 }} /> Expected Award Date</label>
                                <input className="form-input" type="date" />
                            </div>
                        </div>
                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label"><HiOutlineCurrencyRupee style={{ marginRight: 4 }} /> Estimated Cost (₹)</label>
                                <input className="form-input" type="number" placeholder="Enter estimated cost" value={form.estimatedCost} onChange={e => update('estimatedCost', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contract Duration</label>
                                <input className="form-input" placeholder="e.g. 12 months" />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="animate-fade">
                        <h3 style={{ marginBottom: 24 }}>Review & Confirm</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                ['Title', form.title || 'Not specified'],
                                ['Department', form.department || 'Not specified'],
                                ['Category', form.category || 'Not specified'],
                                ['Priority', form.priority],
                                ['Description', form.description || 'Not specified'],
                                ['Estimated Cost', form.estimatedCost ? `₹${Number(form.estimatedCost).toLocaleString('en-IN')}` : 'Not specified'],
                                ['Deadline', form.submissionDeadline || 'Not specified'],
                            ].map(([label, value]) => (
                                <div key={label} style={{ display: 'flex', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                                    <span style={{ width: 180, fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
                                    <span style={{ fontSize: 14, flex: 1 }}>{value}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: 24, padding: 16, background: 'rgba(251,191,36,0.1)', borderRadius: 'var(--border-radius)', fontSize: 13, color: 'var(--warning-400)' }}>
                            ⚠️ Please review all details carefully before publishing. Published tenders cannot be edited without approval.
                        </div>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--border-color)' }}>
                    <button className="btn btn-secondary" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>
                        ← Previous
                    </button>
                    {currentStep < steps.length - 1 ? (
                        <button className="btn btn-primary" onClick={() => setCurrentStep(currentStep + 1)}>
                            Next →
                        </button>
                    ) : (
                        <button className="btn btn-success" onClick={() => alert('Tender published successfully! (Demo)')}>
                            🚀 Publish Tender
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
