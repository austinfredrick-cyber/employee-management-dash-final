import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  displayedColumns: string[] = ['displayId','name', 'department', 'role', 'salary', 'actions'];
  dataSource = new MatTableDataSource<Employee>();
  departments: string[] = ['All', 'IT', 'HR', 'Finance', 'Marketing'];
  selectedDepartment = 'All';

  constructor(private employeeService: EmployeeService, private router: Router, private snackBar: MatSnackBar) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().pipe(
      catchError(error => {
        console.error('Error loading employees:', error);
        this.snackBar.open('Error loading employees', 'Close', { duration: 3000 });
        return of([]);
      })
    ).subscribe(employees => {
      // no transformation needed; displayId comes from backend
      this.dataSource.data = employees;
    });
  }

  applyFilter(): void {
    if (this.selectedDepartment === 'All') {
      this.loadEmployees();
    } else {
      this.employeeService.getEmployees().pipe(
        catchError(error => {
          console.error('Error filtering employees:', error);
          this.snackBar.open('Error filtering employees', 'Close', { duration: 3000 });
          return of([]);
        })
      ).subscribe(employees => {
        this.dataSource.data = employees.filter(emp => emp.department === this.selectedDepartment);
      });
    }
  }

  editEmployee(employee: Employee): void {
    this.router.navigate(['/employees/edit', employee.id]);
  }

  deleteEmployee(employee: Employee): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(employee.id).pipe(
        catchError(error => {
          console.error('Error deleting employee:', error);
          this.snackBar.open('Error deleting employee', 'Close', { duration: 3000 });
          return of(null);
        })
      ).subscribe(() => {
        this.snackBar.open('Employee deleted successfully', 'Close', { duration: 3000 });
        this.loadEmployees();
      });
    }
  }

  viewEmployee(employee: Employee): void {
    this.router.navigate(['/employees', employee.id]);
  }
}