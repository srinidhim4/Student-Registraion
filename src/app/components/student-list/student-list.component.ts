import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css',
})
export class StudentListComponent {
  private studentService = inject(StudentService);
  readonly students = this.studentService.students;

  delete(id: number): void {
    this.studentService.deleteStudent(id);
  }
}
