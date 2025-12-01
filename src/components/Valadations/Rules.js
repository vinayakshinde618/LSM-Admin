// Utility functions for validation

export const required = (value, label = "This field") => {
  if (typeof value === "string") {
    return value?.trim() !== "" ? true : `${label} is required.`;
  }
  return value !== null && value !== undefined ? true : `${label} is required.`;
};
export const requiredArray = (value, label = "This field") => {
  if (!Array.isArray(value)) return `${label} must be an array`;
  return value.length > 0 ? true : `${label} is required and must have at least one selection`;
};

// export const validateTime = (timeString, label = "This field") => {
//   if (!timeString || timeString === "00:00:00") return `${label} is required.`;
//   return true;
// };

export const validateTime = (timeString, label = "This field") => {
  // Reject if empty, null, undefined, or default "00:00:00"
  if (!timeString || timeString === "00:00:00") {
    return `${label} is required.`;
  }

  // Reject if it contains any non-numeric or non-colon characters
  if (!/^\d{2}:\d{2}:\d{2}$/.test(timeString)) {
    return `${label} must be in HH:MM:SS format and contain only numbers.`;
  }

  // // Optional: Further validate hours, minutes, seconds
  // const [hours, minutes, seconds] = timeString.split(":").map(Number);
  // if (hours > 23 || minutes > 59 || seconds > 59) {
  //   return `${label} must be a valid time (HH:MM:SS).`;
  // }

  return true;
};

export const isAlphabet = (value, label = "This field") => {
  if (!value) return `${label} is required.`;
  const trimmedValue = value.trim();
  const regex = /^[A-Za-z]+( [A-Za-z]+)*$/;

  if (/ {2,}/.test(value))
    return `${label} cannot have multiple consecutive spaces.`;
  if (value !== trimmedValue)
    return `${label} cannot have extra space. Add one more word after a space.`;
  if (!regex.test(trimmedValue))
    return `${label} must contain only letters and single spaces between words.`;
  return true;
};

export const isAlphanumeric = (value, label = "This field") => {
  if (!value) return `${label} is required.`;

  const trimmedValue = value.trim();

  const regex = /^[a-zA-Z0-9 ]+$/;

  if (!regex.test(trimmedValue)) {
    return `${label} must contain only letters and numbers.`;
  }
  if (/^\d+$/.test(trimmedValue)) {
    return `${label} cannot be only numbers.`;
  }
  if (/ {2,}/.test(value)) {
    return `${label} cannot have multiple consecutive spaces.`;
  }
  if (value !== trimmedValue) {
    return `${label} cannot have extra space. Add one more word after a space.`;
  }

  return true;
};

export const isAlphanumericWithHyphens = (value, label = "This field") => {
  if (!value) return `${label} is required.`;

  const trimmedValue = value.trim();

  const regex = /^[a-zA-Z0-9-_ ]+$/;

  if (!regex.test(trimmedValue)) {
    return `${label} must contain only letters, numbers, hyphens (-), or underscores (_).`;
  }
  // ❌ Disallow only numbers
  if (/^\d+$/.test(trimmedValue)) {
    return `${label} cannot be only numbers.`;
  }
  // ❌ Disallow only hyphens
  if (/^-+$/.test(trimmedValue)) {
    return `${label} cannot be only hyphens (-).`;
  }
  // ❌ Disallow only underscores
  if (/^_+$/.test(trimmedValue)) {
    return `${label} cannot be only underscores (_).`;
  }
  if (/^[-_]/.test(trimmedValue)) {
    return `${label} must start with a letter or number, not a hyphen (-) or underscore (_).`;
  }
  if (/ {2,}/.test(value)) {
    return `${label} cannot have multiple consecutive spaces.`;
  }
  if (value !== trimmedValue) {
    return `${label} cannot have extra space. Add one more word after a space.`;
  }

  return true;
};

export const isNumber = (value, label = "This field") => {
  if (value === null || value === undefined) return `${label} is required.`;
  const rawValue = String(value);

  if (/\s/.test(rawValue)) return `${label} must not contain spaces.`;
  if (!/^[0-9]+$/.test(rawValue)) return `${label} must contain only numbers.`;
  if (Number(rawValue) <= 0) return `${label} must be greater than 0.`;
  return true;
};

export const isNumberWithDot = (value, label = "This field") => {
  if (value === null || value === undefined) return `${label} is required.`;
  const rawValue = String(value);

  if (/\s/.test(rawValue)) return `${label} must not contain spaces.`;
  const decimalRegex = /^(?:[1-9]\d*|0)?(?:\.\d+)?$/;

  if (!decimalRegex.test(rawValue))
    return `${label} must contain only numbers.`;
  if (Number(rawValue) <= 0) return `${label} must be greater than 0.`;
  return true;
};
export const isNumberEqualToZeroWithDot = (value, label = "This field") => {
  if (value === null || value === undefined) return `${label} is required.`;
  const rawValue = String(value);

  if (/\s/.test(rawValue)) return `${label} must not contain spaces.`;
  const decimalRegex = /^(?:[1-9]\d*|0)?(?:\.\d+)?$/;

  if (!decimalRegex.test(rawValue))
    return `${label} must contain only numbers.`;

  // ✅ Allow 0 or greater
  if (Number(rawValue) < 0) return `${label} must be greater than or equal to 0.`;

  return true;
};

export const isMobileNumber = (value, label = "Mobile Number") => {
  if (!value) return `${label} is required.`;
  const regex = /^[6-9]\d{9}$/;

  if (!/^\d+$/.test(value)) return `${label} must contain only digits.`;
  if (/^0+$/.test(value)) return `${label} cannot be all zeros.`;
  if (!regex.test(value))
    return `${label} must be 10 digits long and start with digits 6 to 9.`;
  return true;
};

export const isPhoneNumber = (value, label = "Phone Number") => {
  if (!value) return `${label} is required.`;
  const regex = /^[2-9]\d{6,10}$/;

  if (!/^\d+$/.test(value)) return `${label} must contain only digits.`;
  if (/^0+$/.test(value)) return `${label} cannot be all zeros.`;
  if (!regex.test(value))
    return `${label} must be 7 to 11 digits long and start with a digit from 2 to 9.`;
  return true;
};

export const isEmail = (value, label = "Email") => {
  if (!value) return `${label} is required.`;
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(value) ? true : `Invalid ${label} address.`;
};

export const minLength =
  (min) =>
  (value, label = "This field") => {
    if (value == null) return `${label} is required.`;
    return (
      String(value).length >= min ||
      `${label} must be at least ${min} characters.`
    );
  };

export const maxLength =
  (max) =>
  (value, label = "This field") => {
    if (value == null) return true;
    return (
      String(value).length <= max ||
      `${label} must not be longer than ${max} characters.`
    );
  };

export const isGSTIN = (value, label = "GSTIN") => {
  if (!value) return `${label} is required.`;
  const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return regex.test(value)
    ? true
    : `${label} must be a valid GSTIN number (e.g., 27ABCDE1234F1Z5).`;
};

export const isPassword = (value) => {
  if (!value) return "Password is required.";
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(value))
    return "Password must contain at least one uppercase letter.";
  if (!/[a-z]/.test(value))
    return "Password must contain at least one lowercase letter.";
  if (!/\d/.test(value)) return "Password must contain at least one number.";
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value))
    return "Password must contain at least one special character.";
  return true;
};

export const isChecked = (value) => value === true || "Must be checked.";

export const isURL = (value) => {
  if (!value) return "URL is required.";
  return (
    /^(https?:\/\/)?([\w\d]+\.)+[\w\d]{2,}(\/.*)?$/.test(value) ||
    "Invalid URL format."
  );
};

export const isValidDate = (value) => {
  if (!value) return "Date is required.";
  return !isNaN(Date.parse(value)) || "Invalid date format.";
};

export const isValidTime = (value) => {
  if (!value) return "Time is required.";
  return (
    /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value) || "Invalid time format."
  );
};

export const handleKeyPress = (e, name) => {
  if (["firstName", "lastName"].includes(name) && !/^[a-zA-Z]$/.test(e.key)) {
    e.preventDefault();
  } else if (name === "mobile" && !/[0-9]/.test(e.key)) {
    e.preventDefault();
  }
};

export const isUpperCase = (value) => {
  return value
    ?.split("")
    .some((char) => char === char.toUpperCase() && isNaN(char));
};

export const isLowerCase = (value) => {
  return value
    ?.split("")
    .some((char) => char === char.toLowerCase() && isNaN(char));
};

export const isSpecialCharacter = (value) => {
  const specialChars = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/";
  return value?.split("").some((char) => specialChars.includes(char));
};

export const isValidMobile = (value) => {
  return /^\d{10}$/.test(value);
};
