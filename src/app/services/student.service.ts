import { Injectable, signal, computed } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private nextId = 1;
  private _students = signal<Student[]>([]);

  readonly students = computed(() => this._students());

  addStudent(data: Omit<Student, 'id'>): void {
    const newStudent: Student = { id: this.nextId++, ...data };
    this._students.update((list) => [...list, newStudent]);
  }

  deleteStudent(id: number): void {
    this._students.update((list) => list.filter((s) => s.id !== id));
  }
}
