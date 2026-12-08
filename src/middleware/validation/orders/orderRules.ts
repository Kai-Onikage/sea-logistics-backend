import validator from 'validator';

import { ErrorValidation } from 'utils/response/custom-error/types';

// checks the request body of POST /orders and PUT /orders/:id, returns the list of errors
export const checkOrderBody = (body: any): ErrorValidation[] => {
  const errors: ErrorValidation[] = [];

  ['clientId', 'statusId', 'employeeId'].forEach((field) => {
    if (body[field] === undefined || body[field] === null || body[field] === '') {
      errors.push({ [field]: `${field} is required` });
    } else if (!validator.isInt(String(body[field]), { min: 1 })) {
      errors.push({ [field]: `${field} must be a positive integer` });
    }
  });

  // the date is optional: when it is omitted, the database sets the current date
  if (body.orderDate !== undefined && body.orderDate !== null && body.orderDate !== '') {
    const date = String(body.orderDate);
    if (!validator.isISO8601(date, { strict: true }) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.push({ orderDate: 'orderDate must be a date in the format YYYY-MM-DD' });
    } else if (!validator.isAfter(date, '2010-01-01')) {
      errors.push({ orderDate: 'orderDate must be later than 2010-01-01' });
    }
  }

  return errors;
};
