import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;

  const orderRepository = getRepository(CargoOrder);
  try {
    const order = await orderRepository.findOne(id);

    if (!order) {
      const customError = new CustomError(404, 'General', 'Not Found', [`Order with id:${id} doesn't exists.`]);
      return next(customError);
    }

    // order_item rows of this order are removed by ON DELETE CASCADE
    await orderRepository.delete(id);

    res.customSuccess(200, 'Order successfully deleted.', { id: order.orderNumber });
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
