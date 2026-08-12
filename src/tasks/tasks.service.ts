import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: number;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Приготовить салат',
      completed: false,
      createdAt: Date.now(),
    },
    {
      id: 2,
      title: 'Запечь мясо',
      completed: true,
      createdAt: Date.now(),
    },
  ];

  private nextId = 3;

  findAll(page?: number, limit?: number, completed?: string): Task[] {
    let result = [...this.tasks];

    if (completed !== undefined) {
      result = result.filter(
        (task) => task.completed === (completed === 'true'),
      );
    }

    if (page && limit) {
      const start = (page - 1) * limit;
      const end = start + limit;

      result = result.slice(start, end);
    }

    return result;
  }

  findById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  create(title: string): Task {
    const task: Task = {
      id: this.nextId++,
      title,
      completed: false,
      createdAt: Date.now(),
    };

    this.tasks.push(task);

    return task;
  }

  update(
    id: number,
    data: {
      title?: string;
      completed?: boolean;
    },
  ): Task | undefined {
    const task = this.findById(id);

    if (!task) {
      return undefined;
    }

    if (data.title !== undefined) {
      task.title = data.title;
    }

    if (data.completed !== undefined) {
      task.completed = data.completed;
    }

    return task;
  }

  delete(id: number): boolean {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return false;
    }

    this.tasks.splice(index, 1);

    return true;
  }
}