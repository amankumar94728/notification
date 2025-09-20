import React, { useEffect, useState } from 'react';
import { listUserAlerts, markRead, markUnread, snooze } from '../api';
import UserAlertList from './UserAlertList.jsx';

export default function UserDashboard() {
  const [alerts, setAlerts] = useState([]);

  const load = async () => {
    const data = await listUserAlerts();
    setAlerts(data);
  };

  useEffect(() => {
    load();
    const id = setInterval(load, 10000); // refresh every 10s
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h3>My Alerts</h3>
      <UserAlertList
        alerts={alerts}
        onRead={async (id) => { await markRead(id); load(); }}
        onUnread={async (id) => { await markUnread(id); load(); }}
        onSnooze={async (id) => { await snooze(id); load(); }}
      />
    </div>
  );
}
