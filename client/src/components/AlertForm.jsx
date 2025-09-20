import React, { useState } from 'react';
import { createAlert } from '../api';
import { toUtcFromIST } from '../utils/time';

export default function AlertForm({ onCreated }) {
  const [form, setForm] = useState({
    title: '',
    message: '',
    severity: 'Info',
    deliveryType: 'In-App',
    visibilityScope: 'Organization',
    visibilityTargetId: '',
    // new IST inputs
    startDate: '',
    startTime: '',
    expiryDate: '',
    expiryTime: ''
  });

  const onChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();

    // Convert IST inputs → UTC Date for backend
    const startTime = toUtcFromIST(form.startDate, form.startTime);
    const expiryTime = form.expiryDate ? toUtcFromIST(form.expiryDate, form.expiryTime) : null;

    // Basic validation
    if (!startTime || isNaN(startTime.getTime())) {
      alert('Please provide a valid start date/time in dd-mm-yyyy and HH:mm.');
      return;
    }
    if (expiryTime && startTime >= expiryTime) {
      alert('Expiry must be after start.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      message: form.message.trim(),
      severity: form.severity,
      deliveryType: form.deliveryType,
      visibilityScope: form.visibilityScope,
      visibilityTargetId: form.visibilityTargetId || null,
      startTime,       // UTC Date
      expiryTime,      // UTC Date
      reminderFrequency: 120,
      createdBy: '000000000000000000000000'
    };

    const res = await createAlert(payload);
    if (res?.error) {
      alert(res.error);
    } else {
      onCreated?.(res);
      setForm({
        title: '',
        message: '',
        severity: 'Info',
        deliveryType: 'In-App',
        visibilityScope: 'Organization',
        visibilityTargetId: '',
        startDate: '',
        startTime: '',
        expiryDate: '',
        expiryTime: ''
      });
    }
  };

  return (
    <form onSubmit={submit} className="form-grid">
      <div className="field">
        <label>Title</label>
        <input className="input" placeholder="Title" value={form.title} onChange={onChange('title')} required />
      </div>

      <div className="field">
        <label>Message</label>
        <textarea className="input" placeholder="Message" rows={4} value={form.message} onChange={onChange('message')} required />
      </div>

      <div className="row-2">
        <div className="field">
          <label>Severity</label>
          <select className="input" value={form.severity} onChange={onChange('severity')}>
            <option>Info</option>
            <option>Warning</option>
            <option>Critical</option>
          </select>
        </div>
        <div className="field">
          <label>Delivery Type</label>
          <select className="input" value={form.deliveryType} onChange={onChange('deliveryType')}>
            <option>In-App</option>
            <option>Email</option>
            <option>SMS</option>
          </select>
        </div>
      </div>

      <div className="row-2">
        <div className="field">
          <label>Visibility Scope</label>
          <select className="input" value={form.visibilityScope} onChange={onChange('visibilityScope')}>
            <option>Organization</option>
            <option>Team</option>
            <option>User</option>
          </select>
          <div className="help">For Team/User scope, provide the corresponding id below.</div>
        </div>
        <div className="field">
          <label>Target Id (Team/User)</label>
          <input className="input" placeholder="ObjectId" value={form.visibilityTargetId} onChange={onChange('visibilityTargetId')} />
        </div>
      </div>

      <div className="row-2">
        <div className="field">
          <label>Start Date (dd-mm-yyyy)</label>
          <input
            className="input"
            placeholder="dd-mm-yyyy"
            value={form.startDate}
            onChange={onChange('startDate')}
            pattern="^\\d{2}-\\d{2}-\\d{4}$"
            required
          />
        </div>
        <div className="field">
          <label>Start Time IST (HH:mm)</label>
          <input
            className="input"
            placeholder="HH:mm"
            value={form.startTime}
            onChange={onChange('startTime')}
            pattern="^\\d{2}:\\d{2}$"
            required
          />
        </div>
      </div>

      <div className="row-2">
        <div className="field">
          <label>Expiry Date (dd-mm-yyyy)</label>
          <input
            className="input"
            placeholder="dd-mm-yyyy"
            value={form.expiryDate}
            onChange={onChange('expiryDate')}
            pattern="^\\d{2}-\\d{2}-\\d{4}$"
          />
        </div>
        <div className="field">
          <label>Expiry Time IST (HH:mm)</label>
          <input
            className="input"
            placeholder="HH:mm"
            value={form.expiryTime}
            onChange={onChange('expiryTime')}
            pattern="^\\d{2}:\\d{2}$"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary">Create Alert</button>
    </form>
  );
}
