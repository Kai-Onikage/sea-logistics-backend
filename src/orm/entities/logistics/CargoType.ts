import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { Cargo } from './Cargo';

@Entity('cargo_type')
export class CargoType {
  @PrimaryGeneratedColumn()
  cargoTypeId: number;

  @Column({ length: 60, unique: true })
  cargoTypeName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  cargoTypeDescription: string | null;

  @OneToMany(() => Cargo, (cargo) => cargo.cargoType)
  cargos: Cargo[];
}
