import { Request, Response, NextFunction } from 'express';

import { CargoOrderResponseDTO } from 'dto/CargoOrderResponseDTO';
import { CargoOrderService } from 'services/CargoOrderService';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const { clientId, statusId, employeeId, orderDate } = req.body;
  try {
    const order = await new CargoOrderService().update(Number(req.params.id), {
      clientId: Number(clientId),
      statusId: Number(statusId),
      employeeId: Number(employeeId),
      orderDate: orderDate || undefined,
    });
    res.customSuccess(200, 'Order successfully saved.', new CargoOrderResponseDTO(order));
  } catch (err) {
    return next(err);
  }
};
