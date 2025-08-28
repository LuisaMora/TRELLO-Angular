import { TaskState } from "../enums/TaskState";

export interface Task {
  id: string;
  title: string;
  description: string;
  state: TaskState;
  isCompleted: boolean;
}
