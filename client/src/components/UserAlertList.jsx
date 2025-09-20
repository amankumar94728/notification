import React from 'react';
import { formatIST } from '../utils/time';

export default function UserAlertList({ alerts, onRead, onUnread, onSnooze }) {
    return (
        <div className="grid">
            {alerts.map((a) => {
                const isRead = a.userState?.isRead;
                const isSnoozed = a.userState?.isSnoozed;
                return (
                    <div key={a._id} className="card stack-sm">
                        <div className="row" style={{ justifyContent: 'space-between' }}>
                            <strong>{a.title}</strong>
                            <span className={`badge ${a.severity.toLowerCase()}`}>{a.severity}</span>
                        </div>
                        <p>{a.message}</p>
                        <div className="row">
                            {!isRead ? (
                                <button className="btn btn-primary" onClick={() => onRead(a._id)}>Mark Read</button>
                            ) : (
                                <button className="btn" onClick={() => onUnread(a._id)}>Mark Unread</button>
                            )}
                            <button className="btn" onClick={() => onSnooze(a._id)} disabled={isSnoozed}>Snooze Today</button>
                            <small style={{ color: 'var(--muted)' }}>
                                Start: {formatIST(a.startTime)} • Expiry: {a.expiryTime ? formatIST(a.expiryTime) : '—'}
                            </small>
                        </div>
                        <div>
                            <em style={{ color: 'var(--muted)' }}>
                                Status: {isRead ? 'Read' : 'Unread'}{isSnoozed ? ' • Snoozed' : ''}
                            </em>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
