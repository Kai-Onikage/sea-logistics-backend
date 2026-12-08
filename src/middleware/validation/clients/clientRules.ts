import validator from 'validator';

import { ErrorValidation } from 'utils/response/custom-error/types';

const asText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

// checks the request body of POST /clients and PUT /clients/:id, returns the list of errors
export const checkClientBody = (body: any): ErrorValidation[] => {
  const errors: ErrorValidation[] = [];
  const required: [string, number][] = [
    ['name', 100],
    ['contactPerson', 100],
    ['country', 60],
    ['address', 200],
  ];

  required.forEach(([field, max]) => {
    const value = asText(body[field]);
    if (validator.isEmpty(value)) {
      errors.push({ [field]: `${field} is required` });
    } else if (!validator.isLength(value, { max })) {
      errors.push({ [field]: `${field} must be at most ${max} characters` });
    }
  });

  const phone = asText(body.phone);
  if (validator.isEmpty(phone)) {
    errors.push({ phone: 'phone is required' });
  } else if (!/^\+[0-9]{10,14}$/.test(phone)) {
    errors.push({ phone: 'phone must start with + and contain 10-14 digits' });
  }

  const email = asText(body.email);
  if (validator.isEmpty(email)) {
    errors.push({ email: 'email is required' });
  } else if (!validator.isEmail(email) || !validator.isLength(email, { max: 255 })) {
    errors.push({ email: 'email is invalid' });
  }

  return errors;
};
