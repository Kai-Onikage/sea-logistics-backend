import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/logistics/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { clientName, clientContactPerson, clientPhone, clientEmail, clientCountry, clientAddress } = req.body;

  const clientRepository = getRepository(Client);
  try {
    const client = clientRepository.create({
      clientName,
      clientContactPerson,
      clientPhone,
      clientEmail,
      clientCountry,
      clientAddress,
    });
    await clientRepository.save(client);

    res.customSuccess(201, 'Client successfully created.', client);
  } catch (err) {
    const customError = new CustomError(409, 'Raw', `Client '${clientEmail}' can't be created.`, null, err);
    return next(customError);
  }
};
