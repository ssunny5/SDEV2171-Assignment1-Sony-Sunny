const MIN_PASSWORD_LENGTH = 8;

function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  // Simple email check for course purposes.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function validateRegistrationInput({ name, email, password }) {
  if (!name || !email || !password) {
    return 'name, email, and password are required';
  }

  if (!isValidEmail(email)) {
    return 'email format is invalid';
  }

  if (String(password).length < MIN_PASSWORD_LENGTH) {
    return `password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  return null;
}

function validateLoginInput({ email, password }) {
  if (!email || !password) {
    return 'email and password are required';
  }

  if (!isValidEmail(email)) {
    return 'email format is invalid';
  }

  return null;
}

function isValidDate(date) {
  if (typeof date !== 'string') return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(date);
}

function isValidTime(time) {
  if (typeof time !== 'string') return false;
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
}

function validateEntryInput({ date, bedTime, wakeTime, quality }) {
  if (!date || !bedTime || !wakeTime || quality === undefined || quality === null || quality === '') {
    return 'date, bedTime, wakeTime, and quality are required';
  }

  if (!isValidDate(date)) {
    return 'date must be in YYYY-MM-DD format';
  }

  if (!isValidTime(bedTime) || !isValidTime(wakeTime)) {
    return 'bedTime and wakeTime must be in HH:MM format (24-hour)';
  }

  const parsedQuality = Number(quality);
  if (!Number.isInteger(parsedQuality) || parsedQuality < 1 || parsedQuality > 5) {
    return 'quality must be an integer between 1 and 5';
  }

  return null;
}

module.exports = {
  MIN_PASSWORD_LENGTH,
  isValidEmail,
  normalizeEmail,
  validateRegistrationInput,
  validateLoginInput,
  validateEntryInput,
};
