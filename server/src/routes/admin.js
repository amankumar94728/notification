import express from 'express';
import { Alert } from '../models/Alert.js';
import { getDashboardMetrics } from '../services/analytics.js';

export const adminRouter = express.Router();

// Create Alert
adminRouter.post('/alerts', async (req, res) => {
  try {
    const payload = req.body;
    const alert = await Alert.create({
      ...payload,
      status: 'Active',
      visibilityScopeRef:
        payload.visibilityScope === 'Organization'
          ? 'Organization'
          : payload.visibilityScope === 'Team'
          ? 'Team'
          : 'User'
    });
    res.status(201).json(alert);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Update/Archive
adminRouter.put('/alerts/:id', async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(alert);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

adminRouter.delete('/alerts/:id', async (req, res) => {
  try {
    await Alert.findByIdAndUpdate(req.params.id, { $set: { archived: true } });
    res.status(204).end();
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// List + filters
adminRouter.get('/alerts', async (req, res) => {
  const { severity, status, audience } = req.query;
  const q = { archived: false };
  if (severity) q.severity = severity;
  if (status) q.status = status;
  if (audience) q.visibilityScope = audience;
  const alerts = await Alert.find(q).sort({ createdAt: -1 });
  res.json(alerts);
});

// Analytics
adminRouter.get('/analytics/dashboard', async (_req, res) => {
  const metrics = await getDashboardMetrics();
  res.json(metrics);
});
