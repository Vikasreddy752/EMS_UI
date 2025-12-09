import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IEmployee } from '../model/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseUrl = "https://localhost:7031/api/Employee"; 
  // Change this URL according to your backend

  constructor(private http: HttpClient) {}

  // ✔ Get all employees
  getAllEmployees(): Observable<IEmployee[]> {
    return this.http.get<IEmployee[]>(this.baseUrl);
  }

  // ✔ Get employee by ID
  getEmployeeById(id: number): Observable<IEmployee> {
    return this.http.get<IEmployee>(`${this.baseUrl}/${id}`);
  }

  // ✔ Add employee
  addEmployee(employee: IEmployee): Observable<IEmployee> {
    return this.http.post<IEmployee>(this.baseUrl, employee);
  }

  // ✔ Update employee
  updateEmployee(id: number, employee: IEmployee): Observable<IEmployee> {
    return this.http.put<IEmployee>(`${this.baseUrl}/${id}`, employee);
  }

  // ✔ Delete employee
  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
