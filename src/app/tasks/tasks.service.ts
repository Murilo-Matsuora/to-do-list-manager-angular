import { Injectable, input, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskModel } from './task.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private apiUrl = 'http://localhost:3000/api/tasks';
  refreshTasks = signal(0);

  constructor(private http: HttpClient) {}

  getAllTasks(): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.apiUrl);
  }

  getTasksByPriority(priority: 'high' | 'medium' | 'low'): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.apiUrl, {
      params: { priority: priority }
    });
  }

  createTask(taskData: {
    priority: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    dueDate?: Date;
    completed: boolean;
}): Observable<TaskModel> {
    return this.http.post<TaskModel>(this.apiUrl, taskData);
  }

  deleteTask(id: string): Observable<any> {
    console.log("ID TO DELETE: " + id);
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  updateTask(id: string, task: Omit<TaskModel, 'id'>): Observable<TaskModel> {
    return this.http.patch<TaskModel>(`${this.apiUrl}/${id}`, task);
  }

  setTaskCompleteness(id: string, completed: boolean): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, { completed: completed });
  }

}