import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Check } from 'typeorm';

import { VesselType } from './VesselType';
import { Voyage } from './Voyage';

@Entity('vessel')
@Check('"vessel_imo_number" ~ \'^[0-9]{7}$\'')
@Check('"vessel_deadweight" > 0')
@Check('"vessel_build_year" BETWEEN 1970 AND 2030')
export class Vessel {
  @PrimaryGeneratedColumn()
  vesselNumber: number;

  @Column({ length: 60 })
  vesselName: string;

  @Column({ type: 'char', length: 7, unique: true })
  vesselImoNumber: string;

  @Column()
  vesselTypeId: number;

  @ManyToOne(() => VesselType, (type) => type.vessels, { nullable: false })
  @JoinColumn({ name: 'vessel_type_id' })
  vesselType: VesselType;

  @Column({ type: 'integer' })
  vesselDeadweight: number;

  @Column({ type: 'smallint' })
  vesselBuildYear: number;

  @OneToMany(() => Voyage, (voyage) => voyage.vessel)
  voyages: Voyage[];
}
