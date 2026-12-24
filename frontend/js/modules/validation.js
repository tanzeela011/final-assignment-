export function validateCheckoutForm(values) {
  const errors = {};

  const name = values.customerName.trim();
  const phone = values.phone.trim();
  const address = values.address.trim();

  if (!name) {
    errors.customerName = "Please enter your full name.";
  } else if (name.length < 2) {
    errors.customerName = "Name must be at least 2 characters.";
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter a contact phone number.";
  } else if (!/^[+\d\s().-]+$/.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (!address) {
    errors.address = "Please enter your delivery address.";
  } else if (address.length < 10) {
    errors.address = "Please include street, house/apt number, and area.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      customerName: name,
      phone,
      address,
    },
  };
}
