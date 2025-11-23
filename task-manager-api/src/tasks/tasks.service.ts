import { Injectable } from '@nestjs/common';
import { TaskDto } from './task.dto';
import { CreateTask } from 'utils/types';

@Injectable()
export class TasksService {
  private tasks = [
    { id: 1, title: 'Task One', completed: false },
    { id: 2, title: 'Task Two', completed: true },
  ];

  getAll() {
    return this.tasks;
  }

  createTask(task: CreateTask) {
    const newTaskId = new Date().getTime();
    this.tasks.push({ id: newTaskId, ...task });
    return;
  }
}
