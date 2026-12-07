import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { Vessel } from './Vessel';

@Entity('vessel_type')
export class VesselType {
  @PrimaryGeneratedColumn()
  vesselTypeId: number;

  @Column({ length: 60, unique: true })
  vesselTypeName: string;

  @OneToMany(() => Vessel, (vessel) => vessel.vesselType)
  vessels: Vessel[];
}
