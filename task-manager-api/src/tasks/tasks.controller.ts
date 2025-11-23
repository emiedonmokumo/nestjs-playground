import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { CreateTask } from 'utils/types';
// import type { Request, Response } from 'express';

@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService) {}

    @Get()
    getAll() {
        return this.tasksService.getAll();
    }

    @Post()
    // createTask(@Req() request: Request, @Res() response: Response) {
    createTask(@Body() body: CreateTask) {
        this.tasksService.createTask(body);
        return { message: 'Task created successfully' };
    }
}
