import { addMinutes, isBefore } from 'date-fns';
import { Alert } from '../models/Alert.js';
import { NotificationDelivery } from '../models/NotificationDelivery.js';
import { UserAlertPreference } from '../models/UserAlertPreference.js';
import { resolveRecipients } from './visibility.js';
import { NotificationDeliveryService } from './delivery.js';

const deliveryService = new NotificationDeliveryService();

function endOfToday() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
}

async function shouldSendReminder(alert, user) {
  // load or create preference
  let pref = await UserAlertPreference.findOne({ userId: user._id, alertId: alert._id });
  if (!pref) {
    pref = await UserAlertPreference.create({ userId: user._id, alertId: alert._id });
  }
  if (pref.isRead) return false;

  // handle snooze reset if day passed
  if (pref.isSnoozed && pref.snoozeUntil && new Date() > pref.snoozeUntil) {
    pref.isSnoozed = false;
    pref.snoozeUntil = null;
    await pref.save();
  }

  if (pref.isSnoozed) return false;

  // check last delivery
  const last = await NotificationDelivery.findOne({ userId: user._id, alertId: alert._id })
    .sort({ deliveryTime: -1 })
    .lean();

  if (!last) return true;

  const nextTime = addMinutes(new Date(last.deliveryTime), alert.reminderFrequency || 120);
  return isBefore(nextTime, new Date());
}

export async function tickReminders() {
  const now = new Date();
  const activeAlerts = await Alert.find({
    archived: false,
    startTime: { $lte: now },
    $or: [{ expiryTime: null }, { expiryTime: { $gt: now } }]
  }).lean();

  for (const alert of activeAlerts) {
    const recipients = await resolveRecipients(alert);
    for (const user of recipients) {
      try {
        if (await shouldSendReminder(alert, user)) {
          await deliveryService.deliver(alert, user, alert.deliveryType || 'In-App');
        }
      } catch (e) {
        // In production: log error, DLQ, retry counters, etc.
        // eslint-disable-next-line no-console
        console.error('Reminder send failed', e.message);
      }
    }
  }

  // Mark expired
  await Alert.updateMany(
    { expiryTime: { $lte: now }, status: { $ne: 'Expired' } },
    { $set: { status: 'Expired' } }
  );
}

export function startScheduler({ tickSeconds = 60 } = {}) {
  // eslint-disable-next-line no-console
  console.log(`Reminder scheduler started (tick ${tickSeconds}s)`);
  setInterval(() => {
    tickReminders().catch((e) => console.error('Scheduler tick error', e));
  }, tickSeconds * 1000);
}
