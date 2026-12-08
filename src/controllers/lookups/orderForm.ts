import { Request, Response, NextFunction } from 'express';

import { EmployeeResponseDTO } from 'dto/EmployeeResponseDTO';
import { OrderStatusResponseDTO } from 'dto/OrderStatusResponseDTO';
import { LookupService } from 'services/LookupService';

// the lists the order form needs for its drop-down fields
export const orderForm = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lookupService = new LookupService();
    const [statuses, employees] = await Promise.all([lookupService.findOrderStatuses(), lookupService.findEmployees()]);
    res.customSuccess(200, 'Lookups for the order form.', {
      statuses: statuses.map((status) => new OrderStatusResponseDTO(status)),
      employees: employees.map((employee) => new EmployeeResponseDTO(employee)),
    });
  } catch (err) {
    return next(err);
  }
};
