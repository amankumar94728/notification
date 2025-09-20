const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';
const userId = import.meta.env.VITE_DEMO_USER_ID;

export async function createAlert(payload) {
  const res = await fetch(`${API}/admin/alerts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return res.json();
}

export async function listAdminAlerts(params = {}) {
  const q = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/admin/alerts?${q}`);
  return res.json();
}

export async function getDashboard() {
  const res = await fetch(`${API}/admin/analytics/dashboard`);
  return res.json();
}

export async function listUserAlerts() {
  const res = await fetch(`${API}/user/alerts?userId=${userId}`);
  return res.json();
}

export async function markRead(alertId) {
  const res = await fetch(`${API}/user/alerts/${alertId}/read?userId=${userId}`, { method: 'PUT' });
  return res.json();
}

export async function markUnread(alertId) {
  const res = await fetch(`${API}/user/alerts/${alertId}/unread?userId=${userId}`, { method: 'PUT' });
  return res.json();
}

export async function snooze(alertId) {
  const res = await fetch(`${API}/user/alerts/${alertId}/snooze?userId=${userId}`, { method: 'PUT' });
  return res.json();
}
