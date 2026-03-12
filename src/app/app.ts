import { Component } from '@angular/core';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentListComponent } from './components/student-list/student-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentFormComponent, StudentListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly title = 'Student Registration & Management System';
}
