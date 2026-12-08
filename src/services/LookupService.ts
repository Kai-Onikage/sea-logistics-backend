import { getRepository } from 'typeorm';

import { Employee } from 'orm/entities/logistics/Employee';
import { OrderStatus } from 'orm/entities/logistics/OrderStatus';

export class LookupService {
  async findOrderStatuses(): Promise<OrderStatus[]> {
    return getRepository(OrderStatus).find({ order: { orderStatusId: 'ASC' } });
  }

  async findEmployees(): Promise<Employee[]> {
    return getRepository(Employee).find({ order: { employeeSurname: 'ASC', employeeFirstName: 'ASC' } });
  }
}
