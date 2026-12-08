import { Request, Response, NextFunction } from 'express';

import { CargoOrderResponseDTO } from 'dto/CargoOrderResponseDTO';
import { CargoOrderService } from 'services/CargoOrderService';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await new CargoOrderService().findAll();
    res.customSuccess(
      200,
      'List of orders.',
      orders.map((order) => new CargoOrderResponseDTO(order)),
    );
  } catch (err) {
    return next(err);
  }
};
