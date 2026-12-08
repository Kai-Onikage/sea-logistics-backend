import { CargoOrder } from 'orm/entities/logistics/CargoOrder';

import { ClientResponseDTO } from './ClientResponseDTO';
import { EmployeeResponseDTO } from './EmployeeResponseDTO';
import { OrderItemResponseDTO } from './OrderItemResponseDTO';
import { OrderStatusResponseDTO } from './OrderStatusResponseDTO';

export class CargoOrderResponseDTO {
  id: number;
  orderDate: string;
  client: ClientResponseDTO;
  status: OrderStatusResponseDTO;
  employee: EmployeeResponseDTO;
  // items and totalCost are present only when the order was loaded together with its items
  items?: OrderItemResponseDTO[];
  totalCost?: number;

  constructor(order: CargoOrder) {
    this.id = order.orderNumber;
    this.orderDate = order.orderDate;
    this.client = new ClientResponseDTO(order.client);
    this.status = new OrderStatusResponseDTO(order.orderStatus);
    this.employee = new EmployeeResponseDTO(order.employee);

    if (order.items) {
      this.items = order.items.map((item) => new OrderItemResponseDTO(item));
      this.totalCost = 0;
      for (const item of this.items) {
        this.totalCost += item.cost;
      }
    }
  }
}
