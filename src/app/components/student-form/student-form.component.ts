import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css',
})
export class StudentFormComponent {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);

  submitted = false;

  studentForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    course: ['', Validators.required],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^[0-9]{10}$/)],
    ],
  });

  get f() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.studentForm.invalid) return;

    const { name, email, course, phone } = this.studentForm.value;
    this.studentService.addStudent({
      name: name!,
      email: email!,
      course: course!,
      phone: phone!,
    });

    this.submitted = false;
    this.studentForm.reset();
  }
}
