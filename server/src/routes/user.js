import express from 'express';
import { Alert } from '../models/Alert.js';
import { User } from '../models/User.js';
import { UserAlertPreference } from '../models/UserAlertPreference.js';
import { resolveRecipients } from '../services/visibility.js';

export const userRouter = express.Router();

// For demo, userId from query; replace with auth middleware in prod
function getUserId(req) {
  return req.query.userId;
}

// Fetch active alerts for a user
userRouter.get('/alerts', async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const now = new Date();
  const alerts = await Alert.find({
    archived: false,
    startTime: { $lte: now },
    $or: [{ expiryTime: null }, { expiryTime: { $gt: now } }]
  }).sort({ severity: -1, createdAt: -1 });

  // Filter by visibility
  const user = await User.findById(userId).lean();
  const visible = [];
  for (const alert of alerts) {
    const recipients = await resolveRecipients(alert);
    if (recipients.find((r) => String(r._id) === String(userId))) visible.push(alert);
  }

  // Attach user state
  const withState = await Promise.all(
    visible.map(async (a) => {
      const pref = await UserAlertPreference.findOne({ userId, alertId: a._id }).lean();
      return { ...a.toObject(), userState: pref || { isRead: false, isSnoozed: false } };
    })
  );

  res.json(withState);
});

// Mark read/unread
userRouter.put('/alerts/:id/read', async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const pref = await UserAlertPreference.findOneAndUpdate(
    { userId, alertId: req.params.id },
    { $set: { isRead: true, lastInteraction: new Date() } },
    { upsert: true, new: true }
  );
  res.json(pref);
});

userRouter.put('/alerts/:id/unread', async (req, res) => {
  const userId = getUserId(req);
  const pref = await UserAlertPreference.findOneAndUpdate(
    { userId, alertId: req.params.id },
    { $set: { isRead: false } },
    { upsert: true, new: true }
  );
  res.json(pref);
});

// Snooze for the day
userRouter.put('/alerts/:id/snooze', async (req, res) => {
  const userId = getUserId(req);
  if (!userId) return res.status(400).json({ error: 'userId required' });
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const pref = await UserAlertPreference.findOneAndUpdate(
    { userId, alertId: req.params.id },
    { $set: { isSnoozed: true, snoozeUntil: end, lastInteraction: new Date() } },
    { upsert: true, new: true }
  );
  res.json(pref);
});
