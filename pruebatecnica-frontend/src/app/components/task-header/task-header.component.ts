import { Component, EventEmitter, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-task-header',
  imports: [ButtonModule],
  templateUrl: './task-header.component.html',
  styleUrl: './task-header.component.css'
})
export class TaskHeaderComponent {
  @Output() addTask = new EventEmitter<void>();

  onAddTask(): void {
    this.addTask.emit();
  }
}
