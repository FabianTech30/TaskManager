import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-task-search',
  imports: [CommonModule, FormsModule, InputTextModule, ButtonModule],
  templateUrl: './task-search.component.html',
  styleUrl: './task-search.component.css'
})
export class TaskSearchComponent {
  @Input() searchId = '';
  @Input() searchError = '';
  @Input() pageError = '';

  @Output() searchIdChange = new EventEmitter<string>();
  @Output() search = new EventEmitter<void>();
  @Output() clear = new EventEmitter<void>();

  onSearchIdChange(value: string): void {
    this.searchIdChange.emit(value);
  }

  onSearch(): void {
    this.search.emit();
  }

  onClear(): void {
    this.clear.emit();
  }
}
