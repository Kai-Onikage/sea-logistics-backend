import { Request, Response, NextFunction } from 'express';

import { CargoOrderResponseDTO } from 'dto/CargoOrderResponseDTO';
import { CargoOrderService } from 'services/CargoOrderService';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await new CargoOrderService().findOne(Number(req.params.id));
    res.customSuccess(200, 'Order found.', new CargoOrderResponseDTO(order));
  } catch (err) {
    return next(err);
  }
};
