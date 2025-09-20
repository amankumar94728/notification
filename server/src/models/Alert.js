import mongoose from 'mongoose';

export const Severity = ['Info', 'Warning', 'Critical'];
export const DeliveryType = ['In-App', 'Email', 'SMS'];
export const VisibilityScope = ['Organization', 'Team', 'User'];
export const AlertStatus = ['Created', 'Active', 'Expired'];

const AlertSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    severity: { type: String, enum: Severity, required: true },
    deliveryType: { type: String, enum: DeliveryType, default: 'In-App' },
    startTime: { type: Date, required: true },
    expiryTime: { type: Date },
    reminderFrequency: { type: Number, default: 120 }, // minutes
    visibilityScope: { type: String, enum: VisibilityScope, required: true },
    visibilityTargetId: { type: mongoose.Schema.Types.ObjectId, refPath: 'visibilityScopeRef' },
    visibilityScopeRef: { type: String }, // 'Organization' | 'Team' | 'User' (for dynamic ref)
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: AlertStatus, default: 'Created' },
    archived: { type: Boolean, default: false }
  },
  { timestamps: true }
);

AlertSchema.index({ visibilityScope: 1, visibilityTargetId: 1 });
AlertSchema.index({ status: 1, startTime: 1, expiryTime: 1 });

export const Alert = mongoose.model('Alert', AlertSchema);
