export interface IEmployee {
  id?: number;       // optional because backend auto-generates the ID
  name: string;
  email: string;
  department: string;
  salary: number;
}
