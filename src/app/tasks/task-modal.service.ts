import { Injectable, signal } from '@angular/core';
import { TaskModel } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskModalService {
  isOpen = signal(false);
  mode = signal<'create' | 'edit'>('create');
  currentTask = signal<TaskModel | null>(null);

  openCreateModal() {
    this.mode.set('create');
    this.currentTask.set(null);
    this.isOpen.set(true);
  }

  openEditModal(task: TaskModel) {
    this.mode.set('edit');
    this.currentTask.set(task);
    this.isOpen.set(true);
  }

  closeModal() {
    this.isOpen.set(false);
    this.currentTask.set(null);
  }
}