import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskCardComponent } from './components/task-card/task-card.component';
import { TaskEditorComponent } from './components/task-editor/task-editor.component';
import { TaskBoardComponent } from './components/task-board/task-board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TaskCardComponent, TaskEditorComponent, TaskBoardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'trello';
}
