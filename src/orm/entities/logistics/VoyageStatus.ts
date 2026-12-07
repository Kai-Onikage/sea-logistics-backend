import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { Voyage } from './Voyage';

@Entity('voyage_status')
export class VoyageStatus {
  @PrimaryGeneratedColumn()
  voyageStatusId: number;

  @Column({ length: 60, unique: true })
  voyageStatusName: string;

  @OneToMany(() => Voyage, (voyage) => voyage.voyageStatus)
  voyages: Voyage[];
}
