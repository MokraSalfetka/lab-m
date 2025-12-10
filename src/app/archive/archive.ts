import { Component, OnInit } from '@angular/core';
import { TasksService } from '../tasks';
import { Task } from '../task';

@Component({
  selector: 'app-archive',
  templateUrl: './archive.html',
  styleUrls: ['./archive.css']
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
