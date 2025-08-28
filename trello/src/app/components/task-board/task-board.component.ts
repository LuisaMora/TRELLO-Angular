import { Component } from '@angular/core';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskState } from '../../enums/TaskState';
import { Task } from '../../interfaces/task';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [TaskCardComponent],
  templateUrl: './task-board.component.html',
  styleUrl: './task-board.component.scss'
})
export class TaskBoardComponent {
taskData = {
     id: '1',
    title: 'Mi primera tarea',
    description: 'Esta es una tarea de ejemplo',
    state: TaskState.TODO,
    isCompleted: false
  };

   onTaskUpdate(updatedTask: Task) {
    console.log('Padre: ¡He recibido el evento del hijo!');
    console.log('La tarea actualizada es:', updatedTask);
    this.taskData = updatedTask;
  }
}
