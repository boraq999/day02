const SHIPMENT_STATUS = {
  CREATED: 'created',
  PICKUP_REQUESTED: 'pickup_requested',
  PICKUP_ASSIGNED: 'pickup_assigned',
  PICKED_UP: 'picked_up',
  IN_WAREHOUSE: 'in_warehouse',
  DISPATCHED: 'dispatched',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  POSTPONED: 'postponed',
  RETURN_REQUESTED: 'return_requested',
  RETURNING: 'returning',
  RETURNED_TO_STORE: 'returned_to_store',
  DAMAGED: 'damaged',
  LOST: 'lost',
  CANCELLED: 'cancelled'
};

const SHIPMENT_TYPE = {
  NORMAL: 'normal',
  URGENT: 'urgent',
  EXCHANGE: 'exchange'
};

const PICKUP_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

const PICKUP_TYPE = {
  SCHEDULED: 'scheduled',
  URGENT: 'urgent'
};

const RUNSHEET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  CLOSED: 'closed'
};

const TRANSACTION_TYPE = {
  COD_COLLECTED: 'cod_collected',
  DELIVERY_FEE: 'delivery_fee',
  URGENT_FEE: 'urgent_fee',
  RETURN_FEE: 'return_fee',
  STORAGE_FEE: 'storage_fee',
  DAMAGE_COMPENSATION: 'damage_compensation',
  SETTLEMENT: 'settlement',
  REFUND: 'refund',
  DRIVER_REMITTANCE: 'driver_remittance'
};

const SETTLEMENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  PAID: 'paid',
  REJECTED: 'rejected'
};

const EXCHANGE_STATUS = {
  REQUESTED: 'requested',
  APPROVED: 'approved',
  PICKUP_SCHEDULED: 'pickup_scheduled',
  PICKED_UP: 'picked_up',
  DELIVERED: 'delivered',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled'
};

const DAMAGE_CLAIM_STATUS = {
  REPORTED: 'reported',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPENSATED: 'compensated'
};

const DAMAGE_TYPE = {
  DAMAGED: 'damaged',
  LOST: 'lost',
  PARTIAL_DAMAGE: 'partial_damage'
};

const NOTIFICATION_TYPE = {
  SHIPMENT_CREATED: 'shipment_created',
  PICKUP_ASSIGNED: 'pickup_assigned',
  SHIPMENT_PICKED: 'shipment_picked',
  SHIPMENT_IN_WAREHOUSE: 'shipment_in_warehouse',
  SHIPMENT_DISPATCHED: 'shipment_dispatched',
  SHIPMENT_DELIVERED: 'shipment_delivered',
  SHIPMENT_RETURNED: 'shipment_returned',
  PAYMENT_RECEIVED: 'payment_received',
  SETTLEMENT_APPROVED: 'settlement_approved'
};

const STORE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended'
};

const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended'
};

const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled'
};

const DAYS_OF_WEEK = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6
};

module.exports = {
  SHIPMENT_STATUS,
  SHIPMENT_TYPE,
  PICKUP_STATUS,
  PICKUP_TYPE,
  RUNSHEET_STATUS,
  TRANSACTION_TYPE,
  SETTLEMENT_STATUS,
  EXCHANGE_STATUS,
  DAMAGE_CLAIM_STATUS,
  DAMAGE_TYPE,
  NOTIFICATION_TYPE,
  STORE_STATUS,
  USER_STATUS,
  SUBSCRIPTION_STATUS,
  DAYS_OF_WEEK
};
