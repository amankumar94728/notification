import React, { useState } from 'react';
import AdminDashboard from './components/AdminDashboard.jsx';
import UserDashboard from './components/UserDashboard.jsx';

export default function App() {
  const [view, setView] = useState('landing');

  return (
    <>
      <div className="header">
        <div className="header-inner container">
          <h2>Alerting Platform</h2>
          <div className="row">
            <button className="btn btn-ghost" onClick={() => setView('landing')}>Home</button>
            <button className="btn btn-primary" onClick={() => setView('admin')}>Admin</button>
            <button className="btn btn-primary" onClick={() => setView('user')}>User</button>
          </div>
        </div>
      </div>

      <main className="container grid">
        {view === 'landing' && (
          <section className="card stack-md">
            <h3 className="card-title">Welcome</h3>
            <p>Use Admin to create/manage alerts and User to interact with notifications.</p>
            <div className="row">
              <button className="btn btn-primary" onClick={() => setView('admin')}>Go to Admin</button>
              <button className="btn" onClick={() => setView('user')}>Go to User</button>
            </div>
          </section>
        )}
        {view === 'admin' && <AdminDashboard />}
        {view === 'user' && <UserDashboard />}
      </main>
    </>
  );
}
