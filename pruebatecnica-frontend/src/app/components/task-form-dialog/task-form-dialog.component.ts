import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { TaskRequest } from '../../models/task.model';

@Component({
  selector: 'app-task-form-dialog',
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    TextareaModule
  ],
  templateUrl: './task-form-dialog.component.html',
  styleUrl: './task-form-dialog.component.css'
})
export class TaskFormDialogComponent {
  @Input() visible = false;
  @Input() isEditMode = false;
  @Input() formError = '';
  @Input() formInfo = '';
  @Input() today = '';
  @Input() statusOptions: { label: string; value: string }[] = [];
  @Input() taskForm: TaskRequest = {
    title: '',
    description: '',
    status: 'PENDING',
    taskDate: ''
  };

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() saveTask = new EventEmitter<void>();

  onVisibleChange(value: boolean): void {
    this.visibleChange.emit(value);
  }

  onCancel(): void {
    this.visibleChange.emit(false);
  }

  onSave(): void {
    this.saveTask.emit();
  }
}
