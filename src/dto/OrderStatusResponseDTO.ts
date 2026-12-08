import { OrderStatus } from 'orm/entities/logistics/OrderStatus';

export class OrderStatusResponseDTO {
  id: number;
  name: string;

  constructor(status: OrderStatus) {
    this.id = status.orderStatusId;
    this.name = status.orderStatusName;
  }
}
