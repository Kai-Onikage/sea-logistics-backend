import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/logistics/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { clientName, clientContactPerson, clientPhone, clientEmail, clientCountry, clientAddress } = req.body;

  const clientRepository = getRepository(Client);
  try {
    const client = await clientRepository.findOne(id);

    if (!client) {
      const customError = new CustomError(404, 'General', `Client with id:${id} not found.`, ['Client not found.']);
      return next(customError);
    }

    client.clientName = clientName;
    client.clientContactPerson = clientContactPerson;
    client.clientPhone = clientPhone;
    client.clientEmail = clientEmail;
    client.clientCountry = clientCountry;
    client.clientAddress = clientAddress;

    try {
      await clientRepository.save(client);
      res.customSuccess(200, 'Client successfully saved.', client);
    } catch (err) {
      const customError = new CustomError(409, 'Raw', `Client '${client.clientEmail}' can't be saved.`, null, err);
      return next(customError);
    }
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
