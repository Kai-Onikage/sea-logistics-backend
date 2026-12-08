import { Request, Response, NextFunction } from 'express';

import { ClientService } from 'services/ClientService';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const client = await new ClientService().remove(Number(req.params.id));
    res.customSuccess(200, 'Client successfully deleted.', { id: client.clientNumber, name: client.clientName });
  } catch (err) {
    return next(err);
  }
};
