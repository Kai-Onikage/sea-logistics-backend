import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { clientNumber, orderStatusId, employeeNumber, orderDate } = req.body;

  const orderRepository = getRepository(CargoOrder);
  try {
    const order = orderRepository.create({ clientNumber, orderStatusId, employeeNumber });
    if (orderDate) {
      order.orderDate = orderDate;
    }
    await orderRepository.save(order);

    // read the saved order again with its relations, so the response contains the nested client, status, employee
    const created = await orderRepository.findOne(order.orderNumber, {
      relations: ['client', 'orderStatus', 'employee'],
    });
    res.customSuccess(201, 'Order successfully created.', created);
  } catch (err) {
    const customError = new CustomError(409, 'Raw', `Order can't be created.`, null, err);
    return next(customError);
  }
};
