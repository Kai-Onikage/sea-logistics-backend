import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { clientNumber, orderStatusId, employeeNumber, orderDate } = req.body;

  const orderRepository = getRepository(CargoOrder);
  try {
    const order = await orderRepository.findOne(id);

    if (!order) {
      const customError = new CustomError(404, 'General', `Order with id:${id} not found.`, ['Order not found.']);
      return next(customError);
    }

    try {
      // update() changes only the listed columns and does not touch the relations
      await orderRepository.update(id, { clientNumber, orderStatusId, employeeNumber, orderDate });
    } catch (err) {
      const customError = new CustomError(409, 'Raw', `Order with id:${id} can't be saved.`, null, err);
      return next(customError);
    }

    const saved = await orderRepository.findOne(id, { relations: ['client', 'orderStatus', 'employee'] });
    res.customSuccess(200, 'Order successfully saved.', saved);
  } catch (err) {
    const customError = new CustomError(400, 'Raw', 'Error', null, err);
    return next(customError);
  }
};
