// Validation helpers
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password) => {
  return password.length >= 8;
};

// Data formatting helpers
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Form helpers
export const validateFormData = (formData, requiredFields) => {
  const errors = {};
  requiredFields.forEach(field => {
    if (!formData[field]) {
      errors[field] = 'This field is required';
    }
  });
  return errors;
};

// Number helpers
export const clamp = (num, min, max) => {
  return Math.min(Math.max(num, min), max);
};

export const roundToDecimal = (num, decimals = 2) => {
  return Number(Math.round(num + 'e' + decimals) + 'e-' + decimals);
};

// Array helpers
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    (result[item[key]] = result[item[key]] || []).push(item);
    return result;
  }, {});
};

// Object helpers
export const omit = (obj, keys) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.includes(key))
  );
};

export const pick = (obj, keys) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => keys.includes(key))
  );
};

export const objEmpty = (obj) => {
  if (!obj) return true;
  if (Object.keys(obj).length == 0) {
    return true
  }
  return false
}
