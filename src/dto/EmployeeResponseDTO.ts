import { Employee } from 'orm/entities/logistics/Employee';

export class EmployeeResponseDTO {
  id: number;
  fullName: string;
  phone: string;

  // hire date and post id are not exposed on purpose
  constructor(employee: Employee) {
    this.id = employee.employeeNumber;
    this.fullName = `${employee.employeeSurname} ${employee.employeeFirstName} ${employee.employeePatronymic}`;
    this.phone = employee.employeeMobileNumber;
  }
}
