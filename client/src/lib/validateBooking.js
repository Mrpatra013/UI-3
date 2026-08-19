const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 1000;

/**
 * Validate and normalise the booking form.
 * Returns { values, errors } — `errors` maps field names to inline messages.
 */
export function validateBooking(form = {}) {
  const values = {
    name: String(form.name ?? "").trim(),
    email: String(form.email ?? "").trim(),
    message: String(form.message ?? "").trim(),
  };

  const errors = {};

  if (values.name.length < 2) errors.name = "Please tell us your name.";
  else if (values.name.length > 80) errors.name = "That name is a little too long.";

  if (!values.email) errors.email = "We need an email to reply to.";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "That email doesn't look right.";

  if (values.message.length > MAX_MESSAGE_LENGTH) errors.message = "Please keep it under 1000 characters.";

  return { values, errors };
}
