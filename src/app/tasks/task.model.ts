export interface TaskModel {
    id: string;
    priority: 'high' | 'medium' | 'low';
    title: string;
    description?: string;
    dueDate?: Date;
    completed: boolean;
}