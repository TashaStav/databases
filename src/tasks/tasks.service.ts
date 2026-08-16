import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.tasksRepository.find();
  }

  async findOne(id: number): Promise<Task | null> {
    return this.tasksRepository.findOneBy({ id });
  }

  async create(taskData: Partial<Task>): Promise<Task> {
    const task = this.tasksRepository.create(taskData);
    return this.tasksRepository.save(task);
  }

  async update(
    id: number,
    taskData: Partial<Task>,
  ): Promise<Task | null> {
    const task = await this.findOne(id);

    if (!task) {
      return null;
    }

    Object.assign(task, taskData);

    return this.tasksRepository.save(task);
  }

  async remove(id: number): Promise<boolean> {
    const task = await this.findOne(id);

    if (!task) {
      return false;
    }

    await this.tasksRepository.remove(task);

    return true;
  }
}