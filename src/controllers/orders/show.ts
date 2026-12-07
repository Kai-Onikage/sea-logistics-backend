import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;

  const orderRepository = getRepository(CargoOrder);
  try {
    const order = await orderRepository.findOne(id, {
      relations: ['client', 'orderStatus', 'employee', 'items', 'items.cargo', 'items.cargo.cargoType', 'items.voyage'],
    });

    if (!order) {
      const customError = new CustomError(404, 'General', `Order with id:${id} not found.`, ['Order not found.']);
      return next(customError);
    }
    res.customSuccess(200, 'Order found.', order);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
