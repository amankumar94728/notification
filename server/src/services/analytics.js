import { Alert } from '../models/Alert.js';
import { NotificationDelivery } from '../models/NotificationDelivery.js';
import { UserAlertPreference } from '../models/UserAlertPreference.js';

export async function getDashboardMetrics() {
  const [totalAlerts, deliveries, readAgg, snoozeAgg, severityAgg] = await Promise.all([
    Alert.countDocuments({}),
    NotificationDelivery.countDocuments({ status: 'Delivered' }),
    UserAlertPreference.aggregate([{ $match: { isRead: true } }, { $count: 'read' }]),
    UserAlertPreference.aggregate([{ $match: { isSnoozed: true } }, { $count: 'snoozed' }]),
    Alert.aggregate([{ $group: { _id: '$severity', count: { $sum: 1 } } }])
  ]);

  return {
    totalAlerts,
    delivered: deliveries,
    read: readAgg[0]?.read || 0,
    snoozed: snoozeAgg[0]?.snoozed || 0,
    bySeverity: severityAgg.reduce((acc, row) => {
      acc[row._id] = row.count;
      return acc;
    }, {})
  };
}
