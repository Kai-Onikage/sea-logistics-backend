import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { CargoOrder } from './CargoOrder';

@Entity('order_status')
export class OrderStatus {
  @PrimaryGeneratedColumn()
  orderStatusId: number;

  @Column({ length: 60, unique: true })
  orderStatusName: string;

  @OneToMany(() => CargoOrder, (order) => order.orderStatus)
  orders: CargoOrder[];
}
