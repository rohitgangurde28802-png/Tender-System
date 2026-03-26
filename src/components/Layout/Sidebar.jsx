import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    HiOutlineViewGrid, HiOutlineDocumentText, HiOutlineClipboardList,
    HiOutlineChartBar, HiOutlineCurrencyRupee, HiOutlineUserGroup,
    HiOutlineShieldCheck, HiOutlineBell, HiOutlineCog, HiOutlineLogout,
    HiOutlineChevronLeft, HiOutlineChevronRight, HiOutlineScale,
    HiOutlineDocumentReport, HiOutlineTrendingUp, HiOutlineClipboardCheck,
} from 'react-icons/hi';
import './Sidebar.css';

const menuItems = [
    { path: '/', label: 'Dashboard', icon: <HiOutlineViewGrid />, perm: 'all' },
    { path: '/tenders', label: 'Tenders', icon: <HiOutlineDocumentText />, perm: 'tenders' },
    { path: '/bids', label: 'Bid Management', icon: <HiOutlineClipboardList />, perm: 'bids' },
    { path: '/evaluation', label: 'Evaluation', icon: <HiOutlineScale />, perm: 'evaluation' },
    { path: '/approvals', label: 'Approvals', icon: <HiOutlineClipboardCheck />, perm: 'approvals' },
    { path: '/vendors', label: 'Vendors', icon: <HiOutlineUserGroup />, perm: 'vendors' },
    { type: 'divider', label: 'Analytics' },
    { path: '/dashboard/executive', label: 'Executive', icon: <HiOutlineTrendingUp />, perm: 'all' },
    { path: '/dashboard/finance', label: 'Finance', icon: <HiOutlineCurrencyRupee />, perm: 'finance' },
    { path: '/dashboard/vendor-analytics', label: 'Vendor Analytics', icon: <HiOutlineChartBar />, perm: 'all' },
    { path: '/dashboard/audit', label: 'Audit & Compliance', icon: <HiOutlineShieldCheck />, perm: 'audit' },
    { type: 'divider', label: 'System' },
    { path: '/audit-trail', label: 'Audit Trail', icon: <HiOutlineDocumentReport />, perm: 'audit' },
    { path: '/reports', label: 'Reports', icon: <HiOutlineDocumentReport />, perm: 'reports' },
    { path: '/notifications', label: 'Notifications', icon: <HiOutlineBell />, perm: 'all' },
];

export default function Sidebar({ collapsed, onToggle }) {
    const { user, logout, hasPermission } = useAuth();
    const location = useLocation();

    const filteredMenu = menuItems.filter(item => {
        if (item.type === 'divider') return true;
        if (item.perm === 'all') return true;
        return hasPermission(item.perm);
    });

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="logo-icon">T</div>
                    {!collapsed && <span className="logo-text">TenderPro</span>}
                </div>
                <button className="toggle-btn" onClick={onToggle}>
                    {collapsed ? <HiOutlineChevronRight /> : <HiOutlineChevronLeft />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {filteredMenu.map((item, i) => {
                    if (item.type === 'divider') {
                        return !collapsed ? (
                            <div key={i} className="nav-divider">{item.label}</div>
                        ) : <div key={i} className="nav-divider-line" />;
                    }
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            end={item.path === '/'}
                            title={collapsed ? item.label : ''}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {!collapsed && <span className="nav-label">{item.label}</span>}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                {!collapsed && user && (
                    <div className="user-info">
                        <div className="user-avatar">{user.avatar}</div>
                        <div className="user-details">
                            <div className="user-name">{user.name}</div>
                            <div className="user-role">{user.roleLabel}</div>
                        </div>
                    </div>
                )}
                <button className="nav-item logout-btn" onClick={logout} title="Logout">
                    <span className="nav-icon"><HiOutlineLogout /></span>
                    {!collapsed && <span className="nav-label">Logout</span>}
                </button>
            </div>
        </aside>
    );
}
