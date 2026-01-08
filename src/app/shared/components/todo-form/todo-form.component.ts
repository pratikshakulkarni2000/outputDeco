import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges {

  @ViewChild('todoForm') todoItem !: NgForm

  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitUpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  @Input() getEditTodo !: Itodo

  isInEditMode : boolean = false

  onAddTodo(){
    if(this.todoItem.valid){
      let todo : Itodo ={
        ...this.todoItem.value,
        todoId : Date.now().toString()
      }
      console.log(todo);
      this.emitNewTodo.emit(todo);
      this.todoItem.reset()
    }
  }

  constructor() { }

  ngOnInit(): void {
  }


  
  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['getEditTodo']['currentValue']){
      this.isInEditMode = true
      this.todoItem.form.patchValue(changes['getEditTodo']['currentValue'])
    }
  }

  onUpdate() {
    if(this.todoItem.valid){
      let obj : Itodo = {
        ...this.todoItem.value,
        todoId : this.getEditTodo.todoId
      }
      this.emitUpdateTodo.emit(obj);
      this.isInEditMode = false
      this.todoItem.reset()
    }
  }

}
