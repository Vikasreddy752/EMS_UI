import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IEmployee } from '../../model/employee.model';

@Component({
  selector: 'app-employee',
  imports: [FormsModule,CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
    employees: IEmployee[] = [];

  // EMPLOYEE FORM MODEL
  employee: IEmployee = {
    name: "",
    email: "",
    department: "",
    salary: 0
  };

  // EDIT MODE
  isEdit: boolean = false;
  editId: number = 0;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  // GET ALL EMPLOYEES
  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe(data => {
      this.employees = data;
    });
  }
   getEmployeeById() {
    if (!this.editId || this.editId <= 0) {
      alert("Please enter a valid employee ID");
      return;
    }

    this.employeeService.getEmployeeById(this.editId).subscribe({
      next: (data) => {
        this.employee = data;
        this.isEdit = true;
      },
      error: () => {
        alert("Employee not found");
      }
    });
  }

  // ADD OR UPDATE EMPLOYEE
  onSubmit() {
    if (this.isEdit) {
      // UPDATE
      this.employeeService.updateEmployee(this.editId, this.employee).subscribe(() => {
        alert("Employee Updated Successfully");
        this.resetForm();
        this.loadEmployees();
      });
    } 
    else {
      // CREATE
      this.employeeService.addEmployee(this.employee).subscribe(() => {
        alert("Employee Added Successfully");
        this.resetForm();
        this.loadEmployees();
      });
    }
  }

  // EDIT EMPLOYEE
  editEmployee(emp: IEmployee) {
    this.isEdit = true;
    this.editId = emp.id!;
    this.employee = { ...emp };
  }

  // DELETE EMPLOYEE
  deleteEmployee(id: number | undefined) {
    if (!id) return;

    if (confirm("Are you sure to delete?")) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        alert("Employee Deleted Successfully");
        this.loadEmployees();
      });
    }
  }

  // RESET FORM
  resetForm() {
    this.isEdit = false;
    this.employee = {
      name: "",
      email: "",
      department: "",
      salary: 0
    };
  }
}