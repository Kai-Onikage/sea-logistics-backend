import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { CargoOrder } from './CargoOrder';

@Entity('client')
export class Client {
  @PrimaryGeneratedColumn()
  clientNumber: number;

  @Column({ length: 100 })
  clientName: string;

  @Column({ length: 100 })
  clientContactPerson: string;

  @Column({ length: 15 })
  clientPhone: string;

  @Column({ length: 255, unique: true })
  clientEmail: string;

  @Column({ length: 60 })
  clientCountry: string;

  @Column({ length: 200 })
  clientAddress: string;

  @OneToMany(() => CargoOrder, (order) => order.client)
  orders: CargoOrder[];
}
