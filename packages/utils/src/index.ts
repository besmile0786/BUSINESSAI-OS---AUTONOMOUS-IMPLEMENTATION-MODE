// BUSINESSAI OS — SHARED UTILITIES (@businessai/utils)

export function redactSensitivePayload(input: string): string {
  const ccRegex = /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13})\b/g;
  let sanitized = input.replace(ccRegex, '[REDACTED_CREDIT_CARD]');
  const ssnRegex = /\b(?!000|666)[0-8][0-9]{2}-(?!00)[0-9]{2}-(?!0000)[0-9]{4}\b/g;
  sanitized = sanitized.replace(ssnRegex, '[REDACTED_SSN]');
  return sanitized;
}

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
