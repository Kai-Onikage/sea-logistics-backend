import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Unique, Check } from 'typeorm';

import { Employee } from './Employee';
import { OrderItem } from './OrderItem';
import { Port } from './Port';
import { Vessel } from './Vessel';
import { VoyageStatus } from './VoyageStatus';

@Entity('voyage')
@Unique('uq_voyage_vessel_departure', ['vesselNumber', 'voyageDepartureDate'])
@Check('"departure_port_number" <> "arrival_port_number"')
@Check('"voyage_arrival_date" > "voyage_departure_date"')
export class Voyage {
  @PrimaryGeneratedColumn()
  voyageNumber: number;

  @Column()
  vesselNumber: number;

  @ManyToOne(() => Vessel, (vessel) => vessel.voyages, { nullable: false })
  @JoinColumn({ name: 'vessel_number' })
  vessel: Vessel;

  @Column()
  departurePortNumber: number;

  @ManyToOne(() => Port, (port) => port.departingVoyages, { nullable: false })
  @JoinColumn({ name: 'departure_port_number' })
  departurePort: Port;

  @Column()
  arrivalPortNumber: number;

  @ManyToOne(() => Port, (port) => port.arrivingVoyages, { nullable: false })
  @JoinColumn({ name: 'arrival_port_number' })
  arrivalPort: Port;

  @Column({ type: 'date' })
  voyageDepartureDate: string;

  @Column({ type: 'date' })
  voyageArrivalDate: string;

  @Column()
  voyageStatusId: number;

  @ManyToOne(() => VoyageStatus, (status) => status.voyages, { nullable: false })
  @JoinColumn({ name: 'voyage_status_id' })
  voyageStatus: VoyageStatus;

  // диспетчер: зв'язок 1у:N, може бути NULL
  @Column({ type: 'integer', nullable: true })
  employeeNumber: number | null;

  @ManyToOne(() => Employee, (employee) => employee.voyages, { nullable: true })
  @JoinColumn({ name: 'employee_number' })
  employee: Employee | null;

  @OneToMany(() => OrderItem, (item) => item.voyage)
  items: OrderItem[];
}
