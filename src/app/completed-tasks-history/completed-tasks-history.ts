import { Component, effect, inject, signal } from '@angular/core';
import { TasksService } from '../tasks/tasks.service';
import { TaskModel } from '../tasks/task.model';
import { Task } from "../tasks/task/task";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-completed-tasks-history',
  imports: [Task, RouterLink],
  templateUrl: './completed-tasks-history.html',
  styleUrl: './completed-tasks-history.css',
})
export class CompletedTasksHistory {
  private tasksService = inject(TasksService);

  completedTasks = signal<TaskModel[]>([]);

  constructor() {
    effect(() => {
      this.tasksService.refreshTasks();
      // Fetch all tasks and filter for completed ones
      this.tasksService.getTasksByPriority('high').subscribe((tasks) => {
        const completed = tasks.filter(t => t.completed);
        this.completedTasks.set(completed);
      });
    });
  }
}
