import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Check } from 'typeorm';

import { Client } from './Client';
import { Employee } from './Employee';
import { OrderItem } from './OrderItem';
import { OrderStatus } from './OrderStatus';

@Entity('cargo_order')
@Check('"order_date" > DATE \'2010-01-01\'')
export class CargoOrder {
  @PrimaryGeneratedColumn()
  orderNumber: number;

  @Column()
  clientNumber: number;

  @ManyToOne(() => Client, (client) => client.orders, { nullable: false })
  @JoinColumn({ name: 'client_number' })
  client: Client;

  @Column()
  orderStatusId: number;

  @ManyToOne(() => OrderStatus, (status) => status.orders, { nullable: false })
  @JoinColumn({ name: 'order_status_id' })
  orderStatus: OrderStatus;

  @Column()
  employeeNumber: number;

  @ManyToOne(() => Employee, (employee) => employee.orders, { nullable: false })
  @JoinColumn({ name: 'employee_number' })
  employee: Employee;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  orderDate: string;

  @OneToMany(() => OrderItem, (item) => item.order)
  items: OrderItem[];
}
