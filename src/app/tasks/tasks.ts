import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { TasksService } from '../tasks';
import {FormsModule} from '@angular/forms';
import {NgForOf} from '@angular/common';
import {forkJoin, Observable} from 'rxjs';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.html',
  imports: [
    FormsModule,
    NgForOf
  ],
  styleUrls: ['./tasks.css']
})
export class Tasks implements OnInit {

  tasks: Task[] = [];
  newTask: Task = {};
  isProcessing = false;

  constructor(private tasksService: TasksService) {
  }

  ngOnInit(): void {
    this.tasksService.index(false).subscribe((tasks: Task[]) => {
      this.tasks = tasks;
    });
  }

  addTask(): void {
    if (!this.newTask.title) {
      return;
    }

    this.isProcessing = true;

    this.newTask.completed = false;
    this.newTask.archived = false;

    this.tasks.unshift(this.newTask);

    this.tasksService.post(this.newTask).subscribe({
      next: () => {
        this.newTask = {};
        this.isProcessing = false;
        this.ngOnInit();
      },
      error: () => {
        this.isProcessing = false;
      }
    });


  }

  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      error: err => {
        alert(err);
        this.ngOnInit();
      }
    });
  }

  archiveCompleted()
  {
    const observables: Observable<any>[] = [];
    for(const task of this.tasks)
    {
      if(!task.completed)
      {
        continue;
      }

      task.archived = true;
      observables.push(this.tasksService.put(task));
    }

    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    });
  }

}
