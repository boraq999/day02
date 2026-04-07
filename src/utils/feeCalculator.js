const calculateDeliveryFee = (zone, isFragile = false, subscription = null) => {
  let baseFee = zone.baseDeliveryFee;
  
  // Add fragile handling fee
  if (isFragile) {
    baseFee += 5;
  }

  // Apply subscription discount
  if (subscription && subscription.discountPercentage > 0) {
    const discount = (baseFee * subscription.discountPercentage) / 100;
    baseFee -= discount;
  }

  return parseFloat(baseFee.toFixed(2));
};

const calculateUrgentFee = (baseAmount = 50) => {
  return parseFloat(baseAmount.toFixed(2));
};

const calculateReturnFee = (originalDeliveryFee) => {
  return parseFloat((originalDeliveryFee * 0.5).toFixed(2));
};

const calculateStorageFee = (days, dailyRate = 2) => {
  if (days <= 3) return 0;
  return parseFloat(((days - 3) * dailyRate).toFixed(2));
};

module.exports = {
  calculateDeliveryFee,
  calculateUrgentFee,
  calculateReturnFee,
  calculateStorageFee
};
