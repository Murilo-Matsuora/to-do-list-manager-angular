import { Routes } from '@angular/router';
import { TasksContainer } from './tasks/tasks-container/tasks-container';
import { ExpandedTaskView } from './tasks/expanded-task-view/expanded-task-view';
import { CompactTaskView } from './tasks/compact-task-view/compact-task-view';
import { CompletedTasksHistory } from './completed-tasks-history/completed-tasks-history';

export const routes: Routes = [
    {
        path: '',
        component: CompactTaskView,
    },
    {
        path: 'tasks/expanded/:priority',
        component: ExpandedTaskView
    },
    {
        path: 'completed',
        component: CompletedTasksHistory,
  },
];
