import { Component, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TasksContainer } from '../tasks-container/tasks-container';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TaskModalService } from '../task-modal.service';

@Component({
  selector: 'app-expanded-task-view',
  imports: [TasksContainer, CommonModule],
  templateUrl: './expanded-task-view.html',
  styleUrl: './expanded-task-view.css',
})
export class ExpandedTaskView {
  private route = inject(ActivatedRoute);
  private taskModalService = inject(TaskModalService);

  priority = toSignal(
    this.route.paramMap.pipe(
      map(params => (params.get('priority') as 'high' | 'medium' | 'low') || 'medium')
    ),
    { initialValue: 'medium' as const }
  );

  priorities: ('high' | 'medium' | 'low')[] = ['high', 'medium', 'low'];

  isExpanded(p: 'high' | 'medium' | 'low'): boolean {
    return p === this.priority();
  }

  openCreateTaskModal() {
    this.taskModalService.openCreateModal();
  }
}
