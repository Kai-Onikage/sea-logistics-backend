import { Request, Response, NextFunction } from 'express';

import { CargoOrderResponseDTO } from 'dto/CargoOrderResponseDTO';
import { CargoOrderService } from 'services/CargoOrderService';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { clientId, statusId, employeeId, orderDate } = req.body;
  try {
    const order = await new CargoOrderService().create({
      clientId: Number(clientId),
      statusId: Number(statusId),
      employeeId: Number(employeeId),
      orderDate: orderDate || undefined,
    });
    res.customSuccess(201, 'Order successfully created.', new CargoOrderResponseDTO(order));
  } catch (err) {
    return next(err);
  }
};
