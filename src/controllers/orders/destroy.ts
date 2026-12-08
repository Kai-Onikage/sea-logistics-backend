import { Request, Response, NextFunction } from 'express';

import { CargoOrderService } from 'services/CargoOrderService';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await new CargoOrderService().remove(Number(req.params.id));
    res.customSuccess(200, 'Order successfully deleted.', { id: order.orderNumber });
  } catch (err) {
    return next(err);
  }
};
