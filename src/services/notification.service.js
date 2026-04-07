const { Notification } = require('../models');
const { NOTIFICATION_TYPE } = require('../config/constants');

class NotificationService {
  async create(userId, type, title, message, data = null) {
    try {
      return await Notification.create({
        userId,
        type,
        title,
        message,
        data
      });
    } catch (error) {
      console.error('Error creating notification:', error);
    }
  }

  async notifyShipmentCreated(shipment, storeUserId) {
    await this.create(
      storeUserId,
      NOTIFICATION_TYPE.SHIPMENT_CREATED,
      'تم إنشاء شحنة جديدة',
      `تم إنشاء الشحنة ${shipment.waybillNumber} بنجاح`,
      { shipmentId: shipment.id, waybillNumber: shipment.waybillNumber }
    );
  }

  async notifyPickupAssigned(pickup, pickerId) {
    await this.create(
      pickerId,
      NOTIFICATION_TYPE.PICKUP_ASSIGNED,
      'مهمة تجميع جديدة',
      `تم تعيين مهمة تجميع جديدة لك`,
      { pickupId: pickup.id }
    );
  }

  async notifyShipmentPicked(shipment, storeUserId) {
    await this.create(
      storeUserId,
      NOTIFICATION_TYPE.SHIPMENT_PICKED,
      'تم تجميع الشحنة',
      `تم تجميع الشحنة ${shipment.waybillNumber}`,
      { shipmentId: shipment.id }
    );
  }

  async notifyShipmentDelivered(shipment, storeUserId) {
    await this.create(
      storeUserId,
      NOTIFICATION_TYPE.SHIPMENT_DELIVERED,
      'تم تسليم الشحنة',
      `تم تسليم الشحنة ${shipment.waybillNumber} بنجاح`,
      { shipmentId: shipment.id }
    );
  }

  async getUserNotifications(userId, limit = 50) {
    return await Notification.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit
    });
  }

  async markAsRead(notificationId) {
    const notification = await Notification.findByPk(notificationId);
    if (notification) {
      await notification.update({
        isRead: true,
        readAt: new Date()
      });
    }
  }

  async markAllAsRead(userId) {
    await Notification.update(
      { isRead: true, readAt: new Date() },
      { where: { userId, isRead: false } }
    );
  }
}

module.exports = new NotificationService();
