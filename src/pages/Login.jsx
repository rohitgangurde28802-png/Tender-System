import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { HiOutlineShieldCheck, HiOutlineLockClosed, HiOutlineMail, HiOutlineKey } from 'react-icons/hi';
import './Login.css';

const roleCards = [
    { key: 'admin', label: 'Administrator', desc: 'Full system access & configuration', icon: '⚙️', color: '#6366f1' },
    { key: 'procurement', label: 'Procurement', desc: 'Manage tenders & vendor relations', icon: '📋', color: '#10b981' },
    { key: 'committee', label: 'Evaluation Committee', desc: 'Technical & financial evaluation', icon: '⚖️', color: '#f59e0b' },
    { key: 'finance', label: 'Finance Dept', desc: 'Budget & financial oversight', icon: '💰', color: '#0ea5e9' },
    { key: 'vendor', label: 'Vendor / Contractor', desc: 'Submit bids & track tenders', icon: '🏗️', color: '#ec4899' },
    { key: 'auditor', label: 'Auditor', desc: 'Compliance & audit trails', icon: '🛡️', color: '#8b5cf6' },
    { key: 'authority', label: 'Approving Authority', desc: 'Review & approve decisions', icon: '👔', color: '#14b8a6' },
];

export default function Login() {
    const { login } = useAuth();
    const [step, setStep] = useState('credentials');
    const [selectedRole, setSelectedRole] = useState(null);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);

    const handleCredentialSubmit = (e) => {
        e.preventDefault();
        setStep('role');
    };

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        setStep('otp');
    };

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }
    };

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        login(selectedRole);
    };

    return (
        <div className="login-page">
            <div className="login-bg-elements">
                <div className="bg-circle c1" />
                <div className="bg-circle c2" />
                <div className="bg-circle c3" />
                <div className="bg-grid" />
            </div>

            <div className="login-container animate-fade">
                <div className="login-brand">
                    <div className="brand-icon"><HiOutlineShieldCheck /></div>
                    <h1>TenderPro</h1>
                    <p>Tender Process Optimization System</p>
                </div>

                {step === 'credentials' && (
                    <form className="login-form animate-fade" onSubmit={handleCredentialSubmit}>
                        <h2>Sign In</h2>
                        <p className="login-subtitle">Enter your credentials to access the portal</p>
                        <div className="form-group">
                            <label className="form-label"><HiOutlineMail style={{ marginRight: 6 }} /> Email Address</label>
                            <input className="form-input" type="email" placeholder="you@organization.gov.in" defaultValue="admin@tenderportal.gov.in" />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><HiOutlineLockClosed style={{ marginRight: 6 }} /> Password</label>
                            <input className="form-input" type="password" placeholder="••••••••" defaultValue="password123" />
                        </div>
                        <div className="form-row">
                            <label className="checkbox-label">
                                <input type="checkbox" defaultChecked /> Remember me
                            </label>
                            <a href="#" className="forgot-link">Forgot password?</a>
                        </div>
                        <button type="submit" className="btn btn-primary btn-lg login-btn">
                            Continue <span>→</span>
                        </button>
                    </form>
                )}

                {step === 'role' && (
                    <div className="role-selection animate-fade">
                        <h2>Select Your Role</h2>
                        <p className="login-subtitle">Choose your access level for this session</p>
                        <div className="role-grid">
                            {roleCards.map(r => (
                                <button
                                    key={r.key}
                                    className="role-card"
                                    onClick={() => handleRoleSelect(r.key)}
                                    style={{ '--role-color': r.color }}
                                >
                                    <span className="role-icon">{r.icon}</span>
                                    <span className="role-label">{r.label}</span>
                                    <span className="role-desc">{r.desc}</span>
                                </button>
                            ))}
                        </div>
                        <button className="btn btn-secondary" onClick={() => setStep('credentials')}>← Back</button>
                    </div>
                )}

                {step === 'otp' && (
                    <form className="otp-form animate-fade" onSubmit={handleOtpSubmit}>
                        <h2>Two-Factor Authentication</h2>
                        <p className="login-subtitle">Enter the 6-digit OTP sent to your registered device</p>
                        <div className="otp-inputs">
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    id={`otp-${i}`}
                                    className="otp-input"
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleOtpChange(i, e.target.value)}
                                    placeholder="•"
                                />
                            ))}
                        </div>
                        <p className="otp-hint">💡 For demo, click Verify with any OTP or leave blank</p>
                        <button type="submit" className="btn btn-primary btn-lg login-btn">
                            <HiOutlineKey /> Verify & Login
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => setStep('role')}>← Back</button>
                    </form>
                )}

                <div className="login-footer">
                    <p>🔒 Secured with End-to-End Encryption</p>
                    <p>© 2025 TenderPro — Government Procurement Portal</p>
                </div>
            </div>
        </div>
    );
}
