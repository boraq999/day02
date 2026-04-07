const ROLES = {
  ADMIN: 'admin',
  STORE: 'store',
  PICKER: 'picker',
  WAREHOUSE_MANAGER: 'warehouse_manager',
  DISPATCHER: 'dispatcher',
  DRIVER: 'driver'
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: ['*'],
  [ROLES.STORE]: [
    'shipment:create',
    'shipment:read',
    'pickup:request',
    'wallet:read',
    'settlement:read',
    'exchange:create'
  ],
  [ROLES.PICKER]: [
    'pickup:read',
    'pickup:accept',
    'pickup:complete'
  ],
  [ROLES.WAREHOUSE_MANAGER]: [
    'warehouse:receive',
    'warehouse:store',
    'warehouse:release',
    'inventory:read'
  ],
  [ROLES.DISPATCHER]: [
    'shipment:assign',
    'runsheet:create',
    'runsheet:close',
    'fee:update'
  ],
  [ROLES.DRIVER]: [
    'runsheet:read',
    'delivery:complete',
    'delivery:return',
    'remittance:create'
  ]
};

module.exports = { ROLES, ROLE_PERMISSIONS };
