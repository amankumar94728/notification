import mongoose from 'mongoose';

const NotificationDeliverySchema = new mongoose.Schema(
  {
    alertId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alert', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    deliveryTime: { type: Date, required: true },
    channel: { type: String, required: true, default: 'In-App' },
    status: { type: String, default: 'Delivered' },
    retryCount: { type: Number, default: 0 },
    errorMessage: { type: String }
  },
  { timestamps: true }
);

NotificationDeliverySchema.index({ userId: 1, alertId: 1, deliveryTime: -1 });

export const NotificationDelivery = mongoose.model('NotificationDelivery', NotificationDeliverySchema);
