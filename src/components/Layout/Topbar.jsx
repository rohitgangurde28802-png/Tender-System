import { useAuth } from '../../context/AuthContext';
import { mockNotifications } from '../../data/mockData';
import { HiOutlineBell, HiOutlineSearch, HiOutlineMenuAlt2 } from 'react-icons/hi';
import { useState } from 'react';
import './Topbar.css';

export default function Topbar({ onMenuToggle }) {
    const { user } = useAuth();
    const [showNotifs, setShowNotifs] = useState(false);
    const unread = mockNotifications.filter(n => !n.read).length;

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button className="mobile-menu-btn" onClick={onMenuToggle}>
                    <HiOutlineMenuAlt2 />
                </button>
                <div className="search-box">
                    <HiOutlineSearch className="search-icon" />
                    <input type="text" placeholder="Search tenders, vendors, bids..." />
                </div>
            </div>

            <div className="topbar-right">
                <div className="notif-wrapper">
                    <button className="topbar-btn" onClick={() => setShowNotifs(!showNotifs)}>
                        <HiOutlineBell />
                        {unread > 0 && <span className="notif-badge">{unread}</span>}
                    </button>
                    {showNotifs && (
                        <div className="notif-dropdown animate-scale">
                            <div className="notif-header">
                                <h4>Notifications</h4>
                                <span className="notif-count">{unread} new</span>
                            </div>
                            {mockNotifications.slice(0, 5).map(n => (
                                <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                                    <div className={`notif-dot ${n.type}`} />
                                    <div>
                                        <div className="notif-title">{n.title}</div>
                                        <div className="notif-msg">{n.message}</div>
                                        <div className="notif-time">{n.time}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="topbar-user">
                    <div className="topbar-avatar">{user?.avatar}</div>
                    <div className="topbar-user-info">
                        <span className="topbar-name">{user?.name}</span>
                        <span className="topbar-role">{user?.roleLabel}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
