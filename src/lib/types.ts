export type TaskCategory = 'work' | 'personal' | 'health';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category: TaskCategory;
  createdAt: string; // ISO string
}
