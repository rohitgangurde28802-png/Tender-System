import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const roles = {
    admin: { label: 'System Administrator', permissions: ['all'] },
    procurement: { label: 'Procurement Officer', permissions: ['tenders', 'bids', 'vendors', 'reports'] },
    committee: { label: 'Evaluation Committee', permissions: ['tenders', 'bids', 'evaluation'] },
    finance: { label: 'Finance Department', permissions: ['tenders', 'finance', 'reports'] },
    vendor: { label: 'Contractor / Vendor', permissions: ['tenders', 'bids', 'documents'] },
    auditor: { label: 'Audit & Compliance', permissions: ['audit', 'reports', 'compliance'] },
    authority: { label: 'Approving Authority', permissions: ['approvals', 'tenders', 'reports'] },
};

const demoUsers = {
    admin: { name: 'Rahul Deshmukh', email: 'admin@tenderportal.gov.in', avatar: 'RD' },
    procurement: { name: 'Priya Sharma', email: 'priya@tenderportal.gov.in', avatar: 'PS' },
    committee: { name: 'Dr. Amit Kulkarni', email: 'amit@tenderportal.gov.in', avatar: 'AK' },
    finance: { name: 'Suresh Patil', email: 'suresh@tenderportal.gov.in', avatar: 'SP' },
    vendor: { name: 'Vikram Singh', email: 'vikram@skylineconstructions.com', avatar: 'VS' },
    auditor: { name: 'Neha Joshi', email: 'neha@audit.gov.in', avatar: 'NJ' },
    authority: { name: 'Commissioner Mehta', email: 'commissioner@gov.in', avatar: 'CM' },
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login = (role) => {
        const userData = {
            ...demoUsers[role],
            role,
            roleLabel: roles[role].label,
            permissions: roles[role].permissions,
        };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('tenderUser', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('tenderUser');
    };

    const hasPermission = (perm) => {
        if (!user) return false;
        return user.permissions.includes('all') || user.permissions.includes(perm);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, hasPermission, roles }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
