const { Pickup, Store } = require('../models');
const { PICKUP_STATUS, PICKUP_TYPE } = require('../config/constants');
const { calculateUrgentFee } = require('../utils/feeCalculator');

class PickupService {
  async requestPickup(storeId, pickupData) {
    const store = await Store.findByPk(storeId);
    
    if (!store) {
      throw new Error('المتجر غير موجود');
    }

    const urgentFee = pickupData.type === PICKUP_TYPE.URGENT ? calculateUrgentFee() : 0;

    const pickup = await Pickup.create({
      storeId,
      ...pickupData,
      urgentFee,
      pickupAddress: pickupData.pickupAddress || store.address,
      status: PICKUP_STATUS.PENDING
    });

    return pickup;
  }

  async getStorePickups(storeId) {
    return await Pickup.findAll({
      where: { storeId },
      order: [['scheduledDate', 'DESC']]
    });
  }
}

module.exports = new PickupService();
