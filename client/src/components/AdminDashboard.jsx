import React, { useEffect, useState } from 'react';
import { getDashboard, listAdminAlerts } from '../api';
import AlertForm from './AlertForm.jsx';
import { formatIST } from '../utils/time';
import AlertList from './AlertList.jsx';

export default function AdminDashboard() {
    const [alerts, setAlerts] = useState([]);
    const [metrics, setMetrics] = useState(null);

    const load = async () => {
        const [a, m] = await Promise.all([listAdminAlerts({}), getDashboard()]);
        setAlerts(a);
        setMetrics(m);
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="grid">
            <section className="card">
                <h3 className="card-title">Create Alert</h3>
                <AlertForm onCreated={load} />
            </section>

            <section className="card">
                <h3 className="card-title">Analytics</h3>
                {metrics && (
                    <div className="row">
                        <span className="badge success">Delivered {metrics.delivered}</span>
                        <span className="badge info">Total {metrics.totalAlerts}</span>
                        <span className="badge">Read {metrics.read}</span>
                        <span className="badge warning">Snoozed {metrics.snoozed}</span>
                    </div>
                )}
            </section>

            <section className="card">
                <h3 className="card-title">All Alerts</h3>
                <table className="table">
                    <thead>
                        <tr><th>Title</th><th>Severity</th><th>Scope</th><th>Start</th><th>Expiry</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        {alerts.map((a) => (
                            <tr key={a._id}>
                                <td>{a.title}</td>
                                <td>
                                    <span className={`badge ${a.severity.toLowerCase()}`}>{a.severity}</span>
                                </td>
                                <td>{a.visibilityScope}</td>
                                <td>{formatIST(a.startTime)}</td>
                                <td>{a.expiryTime ? formatIST(a.expiryTime) : '—'}</td>
                                <td>{a.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
