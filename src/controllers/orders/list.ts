import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  const orderRepository = getRepository(CargoOrder);
  try {
    // relations: JOIN with the related tables, so the response contains nested objects, not only ids
    const orders = await orderRepository.find({
      relations: ['client', 'orderStatus', 'employee'],
      order: { orderNumber: 'ASC' },
    });
    res.customSuccess(200, 'List of orders.', orders);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', `Can't retrieve list of orders.`, null, err);
    return next(customError);
  }
};
