import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-table',
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './task-table.component.html',
  styleUrl: './task-table.component.css'
})
export class TaskTableComponent {
  @Input() tasks: Task[] = [];
  @Input() loading = false;

  @Output() editTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<Task>();

  onEditTask(task: Task): void {
    this.editTask.emit(task);
  }

  onDeleteTask(task: Task): void {
    this.deleteTask.emit(task);
  }
}
