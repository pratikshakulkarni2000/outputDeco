import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { todoArr } from '../../consts/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  editTodo !: Itodo

  getNewTodo(todos : Itodo){
    this.todoData.unshift(todos)
  }

 

  getEditTodo(todo : Itodo){
    this.editTodo = todo
  }

  getUpdatedTodo(todo:Itodo){
    let getIndex = this.todoData.findIndex(t => t.todoId === todo.todoId)
    this.todoData[getIndex]=todo

    this._snackbar.open(`The todoItem updated successfully!!!`,
      'Close',{
        horizontalPosition : 'right',
        verticalPosition : 'bottom',
        duration : 3000
      }
    )
  }

  todoData : Array<Itodo> = todoArr

  constructor(
    private _snackbar : MatSnackBar
  ) { }

  ngOnInit(): void {
  }

}
