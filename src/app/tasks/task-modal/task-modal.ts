import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TasksService } from '../tasks.service';
import { TaskModel } from '../task.model';
import { TaskModalService } from '../task-modal.service';

@Component({
  selector: 'app-task-modal',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './task-modal.html',
  styleUrl: './task-modal.css',
})
export class TaskModal {
  private fb = inject(FormBuilder);
  private tasksService = inject(TasksService);
  taskModalService = inject(TaskModalService);

  taskForm = this.fb.group({
    title: [''],
    description: [''],
    priority: ['medium'],
    dueDate: [''],
    completed: [false]
  });

  constructor() {
    effect(() => {

      if (this.taskModalService.isOpen()) {
        if (this.taskModalService.mode() === 'edit' && this.taskModalService.currentTask()) {
          const task = this.taskModalService.currentTask()!;

          const dueDateString = task.dueDate
            ? new Date(task.dueDate).toISOString().split('T')[0]
            : '';
          this.taskForm.patchValue({
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: dueDateString,
            completed: task.completed
          });
        } else if (this.taskModalService.mode() === 'create') {
          this.taskForm.reset({ priority: 'medium', completed: false });
        }
      }
    });
  }

  closeModal() {
    this.taskModalService.closeModal();
    this.taskForm.reset();
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const task = {
        title: formValue.title || '',
        description: formValue.description || '',
        priority: (formValue.priority || 'medium') as 'high' | 'medium' | 'low',
        dueDate: formValue.dueDate ? new Date(formValue.dueDate) : undefined,
        completed: formValue.completed || false
      };

      if (this.taskModalService.mode() === 'create') {
        this.tasksService.createTask(task).subscribe({
          next: (response) => {
            console.log('Task created:', response);
            this.tasksService.refreshTasks.set(this.tasksService.refreshTasks() + 1);
            this.closeModal();
          },
          error: (error) => {
            console.error('Error creating task:', error);
          }
        });
      } else {
        const taskId = this.taskModalService.currentTask()?.id;
        this.tasksService.updateTask(taskId!, task).subscribe({
          next: (response) => {
            console.log('Task updated:', response);
            this.tasksService.refreshTasks.set(this.tasksService.refreshTasks() + 1);
            this.closeModal();
          },
          error: (error) => {
            console.error('Error updating task:', error);
          }
        });
      }
    }
  }
}