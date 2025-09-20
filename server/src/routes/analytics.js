import express from 'express';
import { NotificationDelivery } from '../models/NotificationDelivery.js';
import { UserAlertPreference } from '../models/UserAlertPreference.js';

export const analyticsRouter = express.Router();

analyticsRouter.get('/alerts/:id', async (req, res) => {
  const alertId = req.params.id;
  const [delivered, read, snoozed] = await Promise.all([
    NotificationDelivery.countDocuments({ alertId }),
    UserAlertPreference.countDocuments({ alertId, isRead: true }),
    UserAlertPreference.countDocuments({ alertId, isSnoozed: true })
  ]);
  res.json({ delivered, read, snoozed });
});
