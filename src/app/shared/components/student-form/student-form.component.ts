import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChange, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../models/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit,OnChanges {

  @ViewChild('stdForm') stdForm !: NgForm
  
  @Output() emitNewStd : EventEmitter<Istd> = new EventEmitter<Istd>()

  @Input() getEditS !: Istd;

  isInEditMode : boolean = false;

  @Output() emitUpdateStd : EventEmitter<Istd> = new EventEmitter<Istd>()


  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['getEditS']['currentValue']){
      this.isInEditMode = true;
      this.stdForm.form.patchValue(changes['getEditS']['currentValue'])
    }
  }

  onStdAdd(){
    if(this.stdForm.valid){
      let obj : Istd = {
        ...this.stdForm.value,
        stdId : Date.now().toString()
      }
      console.log(obj);
      this.emitNewStd.emit(obj);
      this.stdForm.reset();

    }
  }

  onUpdate(){
    if(this.stdForm.valid){
      let obj : Istd = {
        ...this.stdForm.value,
        stdId : this.getEditS.stdId
      }
      this.emitUpdateStd.emit(obj);
      this.isInEditMode = false;
      this.stdForm.reset();
    }
  }


}
