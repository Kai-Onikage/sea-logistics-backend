import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Check } from 'typeorm';

import { Employee } from './Employee';

@Entity('post')
@Check('"post_salary" >= 8000 AND "post_salary" <= 25000')
export class Post {
  @PrimaryGeneratedColumn()
  postNumber: number;

  @Column({ length: 30, unique: true })
  postName: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  postSalary: number;

  @OneToMany(() => Employee, (employee) => employee.post)
  employees: Employee[];
}
