export function validateFieldValue(field, value) {
  if (field.required) {
    if (field.type === 'checkbox') {
      if (!Array.isArray(value) || value.length === 0) {
        return 'Please select at least one option.';
      }
    } else {
      const text = value ? String(value).trim() : '';
      if (text === '') {
        return field.label + ' is required.';
      }
    }
  }

  const trimmed = value ? String(value).trim() : '';
  if (trimmed === '' || field.type === 'checkbox') {
    return '';
  }

  if (field.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      return 'Please enter a valid email address (e.g. name@example.com).';
    }
  }

  if (field.type === 'number' && isNaN(Number(trimmed))) {
    return 'Please enter a valid number.';
  }

  return '';
}

export function buildInitialValues(fields) {
  const values = {};

  for (let i = 0; i < fields.length; i++) {
    const field = fields[i];
    values[field.id] = field.type === 'checkbox' ? [] : '';
  }

  return values;
}
