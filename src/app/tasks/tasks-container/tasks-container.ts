import { Component, computed, effect, inject, input, OnInit, signal } from '@angular/core';
import { Task } from '../task/task';
import { TasksService } from '../tasks.service';
import { NgClass, TitleCasePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks-container',
  imports: [Task, NgClass, TitleCasePipe ],
  templateUrl: './tasks-container.html',
  styleUrl: './tasks-container.css',
})
export class TasksContainer {
  private tasksService = inject(TasksService)
  private router = inject(Router);

  priority = input.required<'high' | 'medium' | 'low'>();
  state = input<'compacted' | 'expanded' | 'shortened'>('compacted');
  link = input.required<string>();

  tasks = signal<any[]>([]);

  constructor() {
  effect(() => {
    this.tasksService.refreshTasks();
    this.tasksService.getTasksByPriority(this.priority()).subscribe((data) => {
      const activeTasks = data.filter(task => !task.completed);
      this.tasks.set(activeTasks);
    });
  });
}

  goToLink() {
    this.router.navigate([this.link()]);
  }

}
