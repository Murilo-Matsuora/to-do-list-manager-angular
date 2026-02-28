import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TaskModal } from './tasks/task-modal/task-modal';
import { TaskModalService } from './tasks/task-modal.service';

@Component({
  selector: 'app-root',
  imports: [TaskModal, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-list');
  private taskModalService = inject(TaskModalService);

  openCreateTaskModal() {
    this.taskModalService.openCreateModal();
  }
}
