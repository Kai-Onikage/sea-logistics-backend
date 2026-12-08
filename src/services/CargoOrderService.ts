import { getRepository } from 'typeorm';

import { CargoOrder } from 'orm/entities/logistics/CargoOrder';
import { CustomError } from 'utils/response/custom-error/CustomError';

export type CargoOrderInput = {
  clientId: number;
  statusId: number;
  employeeId: number;
  orderDate?: string;
};

const FOREIGN_KEY_VIOLATION = '23503';
const BASE_RELATIONS = ['client', 'orderStatus', 'employee'];
const FULL_RELATIONS = [...BASE_RELATIONS, 'items', 'items.cargo', 'items.cargo.cargoType', 'items.voyage'];

export class CargoOrderService {
  private orderRepository = getRepository(CargoOrder);

  async findAll(): Promise<CargoOrder[]> {
    return this.orderRepository.find({ relations: BASE_RELATIONS, order: { orderNumber: 'ASC' } });
  }

  async findOne(id: number): Promise<CargoOrder> {
    const order = await this.orderRepository.findOne(id, { relations: FULL_RELATIONS });
    if (!order) {
      throw new CustomError(404, 'General', `Order with id:${id} not found.`, ['Order not found.']);
    }
    return order;
  }

  async create(data: CargoOrderInput): Promise<CargoOrder> {
    const order = this.orderRepository.create({
      clientNumber: data.clientId,
      orderStatusId: data.statusId,
      employeeNumber: data.employeeId,
    });
    if (data.orderDate) {
      order.orderDate = data.orderDate;
    }
    try {
      await this.orderRepository.save(order);
    } catch (err) {
      throw this.toCustomError(err, `Order can't be created.`);
    }
    return this.findOne(order.orderNumber);
  }

  async update(id: number, data: CargoOrderInput): Promise<CargoOrder> {
    await this.findOne(id); // 404 if the order does not exist
    try {
      await this.orderRepository.update(id, {
        clientNumber: data.clientId,
        orderStatusId: data.statusId,
        employeeNumber: data.employeeId,
        ...(data.orderDate ? { orderDate: data.orderDate } : {}),
      });
    } catch (err) {
      throw this.toCustomError(err, `Order with id:${id} can't be saved.`);
    }
    return this.findOne(id);
  }

  async remove(id: number): Promise<CargoOrder> {
    const order = await this.findOne(id);
    // order_item rows of this order are removed by ON DELETE CASCADE
    await this.orderRepository.delete(id);
    return order;
  }

  private toCustomError(err: any, message: string): CustomError {
    if (err && err.code === FOREIGN_KEY_VIOLATION) {
      return new CustomError(400, 'Validation', message, null, null, [
        { reference: 'Client, status or employee with this id does not exist' },
      ]);
    }
    return new CustomError(409, 'Raw', message, null, err);
  }
}
