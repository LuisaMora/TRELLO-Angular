import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../interfaces/task';
import { TaskState } from '../../enums/TaskState';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss'
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() taskChange = new EventEmitter<Task>();

  editTask() {
    console.log('Hijo: Botón pulsado. Notificando al padre...');
    const updatedTask = { ...this.task, state: TaskState.IN_PROGRESS };
    this.taskChange.emit(updatedTask);
  }
}


