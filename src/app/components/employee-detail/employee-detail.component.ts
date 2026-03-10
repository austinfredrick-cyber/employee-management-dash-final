import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss']
})
export class EmployeeDetailComponent implements OnInit {
  employee: Employee | undefined;

  constructor(private route: ActivatedRoute, private employeeService: EmployeeService, private snackBar: MatSnackBar) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.employeeService.getEmployeeById(id).pipe(
      catchError(error => {
        console.error('Error loading employee:', error);
        this.snackBar.open('Error loading employee', 'Close', { duration: 3000 });
        return of(undefined);
      })
    ).subscribe(employee => {
      this.employee = employee;
    });
  }
}