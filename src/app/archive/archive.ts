import { Component, OnInit } from '@angular/core';
import { TasksService } from '../tasks';
import { Task } from '../task';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-archive',
  templateUrl: './archive.html',
  styleUrls: ['./archive.css'],
  imports: [
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    DatePipe
  ]
})
export class Archive implements OnInit {

  public tasks: Task[] = [];

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.tasksService.index(true).subscribe((tasks: Task[]) => {
      this.tasks = tasks;
    });
  }

  delete(task: Task): void {
    if (!confirm('are  youu sure? you want to delete?')) {
      return;
    }

    this.tasksService.delete(task).subscribe(() => {
      this.ngOnInit();
    });
  }
}
