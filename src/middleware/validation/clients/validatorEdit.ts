import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';
import { CustomError } from 'utils/response/custom-error/CustomError';

import { checkClientBody } from './clientRules';

export const validatorEdit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errorsValidation = checkClientBody(req.body);

    if (
      errorsValidation.length === 0 &&
      (await new ClientService().isEmailTaken(req.body.email.trim(), Number(req.params.id)))
    ) {
      errorsValidation.push({ email: `Email '${req.body.email}' already exists` });
    }

    if (errorsValidation.length !== 0) {
      const customError = new CustomError(
        400,
        'Validation',
        'Edit client validation error',
        null,
        null,
        errorsValidation,
      );
      return next(customError);
    }
    return next();
  } catch (err) {
    return next(err);
  }
};
