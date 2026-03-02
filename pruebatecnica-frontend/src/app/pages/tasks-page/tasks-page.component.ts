import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { TaskFormDialogComponent } from '../../components/task-form-dialog/task-form-dialog.component';
import { TaskHeaderComponent } from '../../components/task-header/task-header.component';
import { TaskSearchComponent } from '../../components/task-search/task-search.component';
import { TaskTableComponent } from '../../components/task-table/task-table.component';
import { Task, TaskRequest } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-tasks-page',
  imports: [TaskHeaderComponent, TaskSearchComponent, TaskTableComponent, TaskFormDialogComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css'
})
export class TasksPageComponent implements OnInit {
  private textRegex = /^[A-Za-z0-9 ]+$/;

  tasks: Task[] = [];
  visibleTasks: Task[] = [];
  loading = false;

  dialogVisible = false;
  isEditMode = false;
  selectedTaskId: number | null = null;

  searchId = '';
  searchError = '';
  formError = '';
  pageError = '';
  formInfo = 'Only letters, numbers and spaces are allowed.';
  today = this.getToday();

  taskForm: TaskRequest = {
    title: '',
    description: '',
    status: 'PENDING',
    taskDate: this.getToday()
  };

  statusOptions = [
    { label: 'PENDING', value: 'PENDING' },
    { label: 'IN_PROGRESS', value: 'IN_PROGRESS' },
    { label: 'DONE', value: 'DONE' }
  ];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.pageError = '';
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (response) => {
        this.tasks = response;
        this.visibleTasks = [...response];
        this.loading = false;
      },
      error: () => {
        this.pageError = 'Could not load tasks.';
        this.loading = false;
      }
    });
  }

  openCreateDialog(): void {
    this.isEditMode = false;
    this.selectedTaskId = null;
    this.formError = '';
    this.taskForm = {
      title: '',
      description: '',
      status: 'PENDING',
      taskDate: this.today
    };
    this.dialogVisible = true;
  }

  openEditDialog(task: Task): void {
    this.isEditMode = true;
    this.selectedTaskId = task.id;
    this.formError = '';
    this.taskForm = {
      title: task.title,
      description: task.description || '',
      status: task.status,
      taskDate: task.taskDate
    };
    this.dialogVisible = true;
  }

  saveTask(): void {
    const validationError = this.validateForm();
    if (validationError) {
      this.formError = validationError;
      return;
    }

    const requestBody: TaskRequest = {
      title: this.taskForm.title.trim(),
      description: this.taskForm.description ? this.taskForm.description.trim() : '',
      status: this.taskForm.status,
      taskDate: this.taskForm.taskDate
    };

    if (this.isEditMode && this.selectedTaskId !== null) {
      this.taskService.updateTask(this.selectedTaskId, requestBody).subscribe({
        next: () => {
          this.dialogVisible = false;
          this.loadTasks();
        },
        error: (error: HttpErrorResponse) => {
          this.formError = this.getApiMessage(error, 'Could not update task.');
        }
      });
      return;
    }

    this.taskService.createTask(requestBody).subscribe({
      next: () => {
        this.dialogVisible = false;
        this.loadTasks();
      },
      error: (error: HttpErrorResponse) => {
        this.formError = this.getApiMessage(error, 'Could not create task.');
      }
    });
  }

  deleteTask(task: Task): void {
    const userConfirm = confirm(`Delete task ${task.id}? This is a soft delete.`);
    if (!userConfirm) {
      return;
    }

    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error: HttpErrorResponse) => {
        this.pageError = this.getApiMessage(error, 'Could not delete task.');
      }
    });
  }

  searchTaskById(): void {
    this.searchError = '';
    const cleanValue = this.searchId.trim();

    if (!cleanValue) {
      this.visibleTasks = [...this.tasks];
      return;
    }

    const idValue = Number(cleanValue);
    if (Number.isNaN(idValue) || idValue <= 0) {
      this.searchError = 'Write a valid id greater than 0.';
      return;
    }

    this.taskService.getTaskById(idValue).subscribe({
      next: (task) => {
        this.visibleTasks = [task];
      },
      error: () => {
        this.visibleTasks = [];
        this.searchError = 'Task not found.';
      }
    });
  }

  clearSearch(): void {
    this.searchId = '';
    this.searchError = '';
    this.visibleTasks = [...this.tasks];
  }

  private validateForm(): string {
    const cleanTitle = this.taskForm.title ? this.taskForm.title.trim() : '';
    const cleanDescription = this.taskForm.description ? this.taskForm.description.trim() : '';

    if (!cleanTitle) {
      return 'Title is required.';
    }

    if (cleanTitle.length < 3 || cleanTitle.length > 120) {
      return 'Title must have 3 to 120 chars.';
    }

    if (!this.textRegex.test(cleanTitle)) {
      return 'You cannot use special characters in title.';
    }

    if (cleanDescription.length > 500) {
      return 'Description max is 500 chars.';
    }

    if (cleanDescription && !this.textRegex.test(cleanDescription)) {
      return 'You cannot use special characters in description.';
    }

    if (!this.taskForm.taskDate) {
      return 'Task date is required.';
    }

    if (this.taskForm.taskDate < this.today) {
      return 'Task date cannot be before current date.';
    }

    if (!this.taskForm.status) {
      return 'Status is required.';
    }

    return '';
  }

  private getToday(): string {
    return new Date().toISOString().split('T')[0];
  }

  private getApiMessage(error: HttpErrorResponse, fallback: string): string {
    if (error.error && error.error.errors) {
      const values = Object.values(error.error.errors) as string[];
      if (values.length > 0) {
        return values[0];
      }
    }

    if (error.error && typeof error.error.message === 'string') {
      return error.error.message;
    }

    return fallback;
  }
}
