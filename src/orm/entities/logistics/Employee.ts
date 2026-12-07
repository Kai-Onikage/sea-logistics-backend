import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Check } from 'typeorm';

import { CargoOrder } from './CargoOrder';
import { Post } from './Post';
import { Voyage } from './Voyage';

@Entity('employee')
@Check('"employee_hire_date" > DATE \'2010-01-01\'')
export class Employee {
  @PrimaryGeneratedColumn()
  employeeNumber: number;

  @Column()
  postNumber: number;

  @ManyToOne(() => Post, (post) => post.employees, { nullable: false })
  @JoinColumn({ name: 'post_number' })
  post: Post;

  @Column({ length: 30 })
  employeeFirstName: string;

  @Column({ length: 30 })
  employeeSurname: string;

  @Column({ length: 30 })
  employeePatronymic: string;

  @Column({ type: 'date' })
  employeeHireDate: string;

  @Column({ type: 'char', length: 10, unique: true })
  employeeMobileNumber: string;

  @OneToMany(() => CargoOrder, (order) => order.employee)
  orders: CargoOrder[];

  @OneToMany(() => Voyage, (voyage) => voyage.employee)
  voyages: Voyage[];
}
