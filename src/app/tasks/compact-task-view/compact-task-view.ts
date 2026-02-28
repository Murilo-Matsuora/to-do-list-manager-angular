import { Component, inject } from '@angular/core';
import { TasksContainer } from "../tasks-container/tasks-container";
import { TaskModalService } from '../task-modal.service';

@Component({
  selector: 'app-compact-task-view',
  imports: [TasksContainer],
  templateUrl: './compact-task-view.html',
  styleUrl: './compact-task-view.css',
})
export class CompactTaskView {
  private taskModalService = inject(TaskModalService);

  openCreateTaskModal() {
    this.taskModalService.openCreateModal();
  }
}
