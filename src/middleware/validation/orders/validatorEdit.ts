import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { checkOrderBody } from './orderRules';

export const validatorEdit = async (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation = checkOrderBody(req.body);

  if (errorsValidation.length !== 0) {
    const customError = new CustomError(400, 'Validation', 'Edit order validation error', null, null, errorsValidation);
    return next(customError);
  }
  return next();
};
