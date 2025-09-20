import { NotificationDelivery } from '../models/NotificationDelivery.js';

class InAppNotificationStrategy {
  async deliver(alert, user) {
    await NotificationDelivery.create({
      alertId: alert._id,
      userId: user._id,
      deliveryTime: new Date(),
      channel: 'In-App',
      status: 'Delivered'
    });
    // Hook: emit WS event here if you add websockets later
    return { success: true };
  }
}

export class NotificationDeliveryService {
  constructor() {
    this.strategies = {
      'In-App': new InAppNotificationStrategy()
      // 'Email': new EmailStrategy(), 'SMS': new SMSStrategy()
    };
  }
  async deliver(alert, user, channel = 'In-App') {
    const strat = this.strategies[channel];
    if (!strat) throw new Error(`Unsupported channel ${channel}`);
    return strat.deliver(alert, user);
  }
}
