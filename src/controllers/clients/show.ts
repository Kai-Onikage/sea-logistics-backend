import { Request, Response, NextFunction } from 'express';

import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { ClientService } from 'services/ClientService';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const client = await new ClientService().findOne(Number(req.params.id));
    res.customSuccess(200, 'Client found.', new ClientResponseDTO(client));
  } catch (err) {
    return next(err);
  }
};
