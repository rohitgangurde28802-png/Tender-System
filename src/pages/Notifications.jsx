import { useState } from 'react';
import { mockNotifications } from '../data/mockData';
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineTrash } from 'react-icons/hi';

const typeColors = { info: '#38bdf8', success: '#34d399', warning: '#fbbf24', danger: '#f87171' };
const typeIcons = { info: 'ℹ️', success: '✅', warning: '⚠️', danger: '🚨' };

export default function Notifications() {
    const [notifications, setNotifications] = useState(mockNotifications);

    const markAllRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));
    const unread = notifications.filter(n => !n.read).length;

    return (
        <div className="animate-fade">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Notifications</h1>
                    <p className="page-subtitle">{unread} unread notification{unread !== 1 ? 's' : ''}</p>
                </div>
                <button className="btn btn-secondary" onClick={markAllRead}><HiOutlineCheckCircle /> Mark All as Read</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {notifications.map(n => (
                    <div key={n.id} className="glass-card" style={{
                        padding: '16px 20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        borderLeft: `4px solid ${typeColors[n.type]}`,
                        opacity: n.read ? 0.6 : 1,
                        transition: 'opacity var(--transition)',
                    }}>
                        <span style={{ fontSize: 24 }}>{typeIcons[n.type]}</span>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <strong style={{ fontSize: 14 }}>{n.title}</strong>
                                {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: typeColors[n.type] }} />}
                            </div>
                            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{n.message}</p>
                        </div>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{n.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
