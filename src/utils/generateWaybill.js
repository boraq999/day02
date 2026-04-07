const { v4: uuidv4 } = require('uuid');

const generateWaybillNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = uuidv4().split('-')[0].toUpperCase();
  return `WB-${timestamp}-${random}`;
};

const generateRunsheetCode = () => {
  const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RS-${date}-${random}`;
};

const generateSettlementCode = () => {
  const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ST-${date}-${random}`;
};

const generateRemittanceCode = () => {
  const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RM-${date}-${random}`;
};

module.exports = {
  generateWaybillNumber,
  generateRunsheetCode,
  generateSettlementCode,
  generateRemittanceCode
};
