import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  hybrid = true;
  editTaskId: number | null = null;
  editTaskIndex: number | null = null;
  add:any = null;

  task = ' ';
  taskList: { id: number; task: string }[] = [];

  

  addTask() {
    if (this.editTaskId !== null && this.editTaskIndex !== null) {
      this.taskList[this.editTaskIndex] = {
        id: this.editTaskId,
        task: this.task,
      };
      this.editTaskId = null;
      this.editTaskIndex = null;
    } else {
      this.taskList.push({ id: this.taskList.length + 1, task: this.task });
    }
    this.task = '';
    this.add = false;
    console.log('add', this.taskList);

    if( this.task === ''){
      this.add = false;
    }

   


    
  }

  deleteTask(id: number) {
    this.taskList.filter((task) => {
      if (task.id === id) {
        this.taskList = this.taskList.filter((task) => task.id !== id);
      }
    });

    console.log('delete', this.taskList);

    this.hybrid = false;
  }

  editTask(id: number) {
    const editTaskIndex = this.taskList.findIndex((task) => task.id === id);
    if (editTaskIndex !== -1) {
      this.task = this.taskList[editTaskIndex].task;
      this.editTaskId = id;

      this.editTaskIndex = editTaskIndex;
    }

    this.add = true;

    
   
  }

 
}
