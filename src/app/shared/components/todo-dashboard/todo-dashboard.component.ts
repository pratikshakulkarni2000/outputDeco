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

  todoData : Array<Itodo> = [];
  
  editTodo !: Itodo

  
  ngOnInit(): void {
    let std = localStorage.getItem("todos")
    if(std){
      this.todoData = JSON.parse(std)
    }else{
      this.todoData = [...todoArr]
      this.saveData()
    }
  }

  private saveData(){
    localStorage.setItem("todos",JSON.stringify(this.todoData))
  }

  getNewTodo(todos : Itodo){
    this.todoData.unshift(todos)
    this.saveData()
  }

  getEditTodo(todo : Itodo){
    this.editTodo = todo
  }

  getUpdatedTodo(todo:Itodo){
    let getIndex = this.todoData.findIndex(t => t.todoId === todo.todoId)
    this.todoData[getIndex]=todo;
    this.saveData()

    this._snackbar.open(`The todoItem updated successfully!!!`,
      'Close',{
        horizontalPosition : 'right',
        verticalPosition : 'bottom',
        duration : 3000
      }
    )
  }

  // todoData : Array<Itodo> = todoArr

  



  constructor(
    private _snackbar : MatSnackBar
  ) { }


}
