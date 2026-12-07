import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique, Check } from 'typeorm';

import { Cargo } from './Cargo';
import { CargoOrder } from './CargoOrder';
import { Voyage } from './Voyage';

@Entity('order_item')
@Unique('uq_order_item', ['orderNumber', 'cargoNumber', 'voyageNumber'])
@Check('"item_weight" > 0')
@Check('"item_volume" > 0')
@Check('"item_cost" >= 0')
export class OrderItem {
  @PrimaryGeneratedColumn()
  orderItemNumber: number;

  @Column()
  orderNumber: number;

  @ManyToOne(() => CargoOrder, (order) => order.items, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_number' })
  order: CargoOrder;

  @Column()
  cargoNumber: number;

  @ManyToOne(() => Cargo, (cargo) => cargo.items, { nullable: false })
  @JoinColumn({ name: 'cargo_number' })
  cargo: Cargo;

  @Column()
  voyageNumber: number;

  @ManyToOne(() => Voyage, (voyage) => voyage.items, { nullable: false })
  @JoinColumn({ name: 'voyage_number' })
  voyage: Voyage;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  itemWeight: number;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  itemVolume: number;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  itemCost: number;
}
