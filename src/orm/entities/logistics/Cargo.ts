import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';

import { CargoType } from './CargoType';
import { OrderItem } from './OrderItem';

@Entity('cargo')
export class Cargo {
  @PrimaryGeneratedColumn()
  cargoNumber: number;

  @Column({ length: 100, unique: true })
  cargoName: string;

  @Column()
  cargoTypeId: number;

  @ManyToOne(() => CargoType, (type) => type.cargos, { nullable: false })
  @JoinColumn({ name: 'cargo_type_id' })
  cargoType: CargoType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  cargoSpecialConditions: string | null;

  @OneToMany(() => OrderItem, (item) => item.cargo)
  items: OrderItem[];
}
