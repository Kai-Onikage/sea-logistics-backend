import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/logistics/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;

  const clientRepository = getRepository(Client);
  try {
    const client = await clientRepository.findOne(id);

    if (!client) {
      const customError = new CustomError(404, 'General', 'Not Found', [`Client with id:${id} doesn't exists.`]);
      return next(customError);
    }

    try {
      await clientRepository.delete(id);
    } catch (err) {
      // the client still has orders: the foreign key forbids deleting it
      const customError = new CustomError(409, 'Raw', `Client with id:${id} can't be deleted.`, null, err);
      return next(customError);
    }

    res.customSuccess(200, 'Client successfully deleted.', { id: client.clientNumber, name: client.clientName });
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
