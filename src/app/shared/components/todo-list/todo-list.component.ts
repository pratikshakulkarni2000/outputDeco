import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todosArr : Array<Itodo> = []
  @Output() emitRemoveTodo : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  trackById (index : number, todo : Itodo){
    return todo.todoId
  }
// trackById >>>>>> prevent to recreate unwanted dom

  constructor(
    private _snackBar : MatSnackBar,
    private _matdialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(t : Itodo){
    // we provide data  from outside so config
    let matConfig = new MatDialogConfig()
    matConfig.width = '600px'
    matConfig.data = `Are you sure want to delete todoItem with id ${t.todoId} ?`

    // to open matDialog instance on get cnfm component
      let matDialogRef = this._matdialog.open(GetConfirmComponent)
      // to get the mssg open in getCnfm component>>>>>>>(now the users value yes or no we need here >>>>>>>in ts close calls immediate here afterClosed calls)

      matDialogRef.afterClosed()
        .subscribe(flag => {
          if(flag){
            let getIndex = this.todosArr.findIndex(todo => todo.todoId === t.todoId)
            this.todosArr.splice(getIndex,1)

            this._snackBar.open(`The todoItem removed successfully !!!`,
              'Close',{
                horizontalPosition : 'left',
                verticalPosition : 'bottom',
                duration : 3000
              }
            )
          }
        })
  }



  onEditTodo(todo : Itodo) {
      this.emitEditTodo.emit(todo)
  }

}
