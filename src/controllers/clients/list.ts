import { Request, Response, NextFunction } from 'express';

import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { ClientService } from 'services/ClientService';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const clients = await new ClientService().findAll();
    res.customSuccess(
      200,
      'List of clients.',
      clients.map((client) => new ClientResponseDTO(client)),
    );
  } catch (err) {
    return next(err);
  }
};
