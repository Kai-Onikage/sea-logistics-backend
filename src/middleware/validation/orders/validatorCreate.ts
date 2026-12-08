import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { checkOrderBody } from './orderRules';

export const validatorCreate = async (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation = checkOrderBody(req.body);

  if (errorsValidation.length !== 0) {
    const customError = new CustomError(
      400,
      'Validation',
      'Create order validation error',
      null,
      null,
      errorsValidation,
    );
    return next(customError);
  }
  return next();
};
