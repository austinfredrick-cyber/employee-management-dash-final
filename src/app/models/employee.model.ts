export interface Employee {
  id: string;
  displayId?: number; // numeric id stored in backend
  name: string;
  email: string;
  role: string;
  department: string;
  salary: number;
  joiningDate: string;
}