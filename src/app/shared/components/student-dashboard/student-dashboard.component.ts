import { Component, OnInit } from '@angular/core';
import { StdData } from '../../consts/student';
import { Istd } from '../../models/student';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  stdArr : Array<Istd> = [];
   // stdArr : Array<Istd> = StdData
  editStd !: Istd

   constructor(
    private _snackBar : MatSnackBar
   ) { }

  ngOnInit(): void {
    let std = localStorage.getItem("stds");
    if(std){
      this.stdArr = JSON.parse(std)
    }else{
      this.stdArr = [...StdData]
      this.saveData()
    }
  }

  private saveData(){
    localStorage.setItem("stds",JSON.stringify(this.stdArr))
  }

  getNewStd(std :Istd){
    this.stdArr.push(std)
    this.saveData()
  }

  getRemoveStd(id : string){
    this.stdArr = this.stdArr.filter(s => s.stdId !== id);
    this.saveData()
  }

  getEditStd(std:Istd){
    this.editStd = std
  }

  getUpdateS(s : Istd){
    let getIndex = this.stdArr.findIndex(std => std.stdId === s.stdId)
    this.stdArr[getIndex] = s;
    this.saveData()

    this._snackBar.open(`Student information updated successfully !!!`,
      "Close",{
        horizontalPosition : 'left',
        verticalPosition : 'top',
        duration : 3000
      }
    )
  }

 

 

}
