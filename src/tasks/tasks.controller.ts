import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  NotFoundException,
  BadRequestException,
  HttpCode,
} from '@nestjs/common';

import { TasksService } from './tasks.service';

@Controller('api/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('completed') completed?: string,
  ) {
    return this.tasksService.findAll(
      page ? Number(page) : undefined,
      limit ? Number(limit) : undefined,
      completed,
    );
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    const task = this.tasksService.findById(parseInt(id));

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  @Post()
  create(@Body() body: { title?: string }) {
    const { title } = body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('Title is required');
    }

    return this.tasksService.create(title.trim());
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: {
      title?: string;
      completed?: boolean;
    },
  ) {
    const { title, completed } = body;

    if (
      title !== undefined &&
      (typeof title !== 'string' || title.trim() === '')
    ) {
      throw new BadRequestException(
        'Title must be a non-empty string',
      );
    }

    if (
      completed !== undefined &&
      typeof completed !== 'boolean'
    ) {
      throw new BadRequestException(
        'Completed must be a boolean',
      );
    }

    const task = this.tasksService.update(parseInt(id), {
      title: title?.trim(),
      completed,
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  @Delete(':id')
  @HttpCode(204)
  delete(@Param('id') id: string) {
    const deleted = this.tasksService.delete(parseInt(id));

    if (!deleted) {
      throw new NotFoundException('Task not found');
    }
  }
}