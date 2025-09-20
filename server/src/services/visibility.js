import { User } from '../models/User.js';

export async function resolveRecipients(alert) {
  if (alert.visibilityScope === 'Organization') {
    return User.find({}).lean();
  }
  if (alert.visibilityScope === 'Team') {
    return User.find({ teamId: alert.visibilityTargetId }).lean();
  }
  if (alert.visibilityScope === 'User') {
    return User.find({ _id: alert.visibilityTargetId }).lean();
  }
  return [];
}
