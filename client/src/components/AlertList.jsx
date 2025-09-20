import React from 'react';

export default function AlertList({ alerts }) {
  return (
    <table border="1" cellPadding="6">
      <thead>
        <tr><th>Title</th><th>Severity</th><th>Scope</th><th>Start</th><th>Expiry</th><th>Status</th></tr>
      </thead>
      <tbody>
        {alerts.map((a) => (
          <tr key={a._id}>
            <td>{a.title}</td>
            <td>{a.severity}</td>
            <td>{a.visibilityScope}</td>
            <td>{new Date(a.startTime).toLocaleString()}</td>
            <td>{a.expiryTime ? new Date(a.expiryTime).toLocaleString() : '—'}</td>
            <td>{a.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
