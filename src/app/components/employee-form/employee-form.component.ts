import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  employeeForm: FormGroup;
  isEdit = false;
  employeeId: string | null = null;
  departments = ['IT', 'HR', 'Finance', 'Marketing'];
  roles = ['Developer', 'Manager', 'Analyst', 'Designer'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      department: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(0)]],
      joiningDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEdit = true;
        this.employeeId = id;
        this.employeeService.getEmployeeById(this.employeeId).pipe(
          catchError(error => {
            console.error('Error loading employee:', error);
            this.snackBar.open('Error loading employee', 'Close', { duration: 3000 });
            return of(null);
          })
        ).subscribe(employee => {
          if (employee) {
            this.employeeForm.patchValue({ ...employee, joiningDate: new Date(employee.joiningDate) });
          }
        });
      }
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      const formValue = this.employeeForm.value;
      const employee: Employee = {
        ...formValue,
        joiningDate: formValue.joiningDate.toISOString().split('T')[0]
      };
      if (this.isEdit) {
        employee.id = this.employeeId!;
        // preserve existing displayId (form doesn't allow editing it)
        this.employeeService.updateEmployee(employee).pipe(
          catchError(error => {
            console.error('Error updating employee:', error);
            this.snackBar.open('Error updating employee', 'Close', { duration: 3000 });
            return of(null);
          })
        ).subscribe(() => {
          if (this.isEdit) {
            this.snackBar.open('Employee updated successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/employees']);
          }
        });
      } else {
        // add a random displayId for persistence
        employee.displayId = Math.floor(Math.random() * 1000000);
        this.employeeService.addEmployee(employee).pipe(
          catchError(error => {
            console.error('Error adding employee:', error);
            this.snackBar.open('Error adding employee', 'Close', { duration: 3000 });
            return of(null);
          })
        ).subscribe(() => {
          if (!this.isEdit) {
            this.snackBar.open('Employee added successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/employees']);
          }
        });
      }
    }
  }
}