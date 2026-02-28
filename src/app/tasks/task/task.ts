import { Component, inject, input, signal, ViewChild } from '@angular/core';

import { type TaskModel } from '../task.model';
import { NgClass } from '@angular/common';
import { TasksService } from '../tasks.service';
import { TaskModalService } from '../task-modal.service';

@Component({
  selector: 'app-task',
  imports: [NgClass],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  private tasksService = inject(TasksService);
  private taskModalService = inject(TaskModalService);
  task = input.required<TaskModel>();
  isExpanded = signal(true);

  getFormattedDate() {
    const date = this.task().dueDate;
    if (!date) return '';
    const dateString = new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
    return dateString;
  }

  onCompleteTask() {
    this.tasksService.setTaskCompleteness(this.task().id, true).subscribe({
      next: (response) => {
        console.log('Complete Task response:', response);
        console.log('Success:', response.success);
      },
      error: (error) => {
        console.error('Error setting task as complete:', error);
      }
    });
  }

  onDeleteTask() {
    this.tasksService.deleteTask(this.task().id).subscribe({
      next: (response) => {
        console.log('Delete task response:', response);
        console.log('Success:', response.success);
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
  }

  onEditTask() {
    this.taskModalService.openEditModal(this.task());
  }

  onToggleExpanded() {
    this.isExpanded.set(!this.isExpanded());
  }
}
