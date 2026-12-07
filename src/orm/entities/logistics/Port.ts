import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Check } from 'typeorm';

import { Voyage } from './Voyage';

@Entity('port')
@Check('"port_unlocode" ~ \'^[A-Z]{5}$\'')
export class Port {
  @PrimaryGeneratedColumn()
  portNumber: number;

  @Column({ length: 60 })
  portName: string;

  @Column({ length: 60 })
  portCountry: string;

  @Column({ type: 'char', length: 5, unique: true })
  portUnlocode: string;

  @OneToMany(() => Voyage, (voyage) => voyage.departurePort)
  departingVoyages: Voyage[];

  @OneToMany(() => Voyage, (voyage) => voyage.arrivalPort)
  arrivingVoyages: Voyage[];
}
