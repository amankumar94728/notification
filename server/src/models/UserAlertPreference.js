import mongoose from 'mongoose';

const UserAlertPreferenceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert', required: true },
    isRead: { type: Boolean, default: false },
    isSnoozed: { type: Boolean, default: false },
    snoozeUntil: { type: Date },
    lastInteraction: { type: Date }
  },
  { timestamps: true }
);

UserAlertPreferenceSchema.index({ userId: 1, alertId: 1 }, { unique: true });
UserAlertPreferenceSchema.index({ isSnoozed: 1, snoozeUntil: 1 });

export const UserAlertPreference = mongoose.model('UserAlertPreference', UserAlertPreferenceSchema);
