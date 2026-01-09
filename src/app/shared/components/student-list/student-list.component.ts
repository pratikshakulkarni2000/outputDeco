import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent implements OnInit {
  @Input() stdInfo!: Array<Istd>;
  @Output() emitRemoveStd = new EventEmitter<string>();
  @Output() emitEditStd : EventEmitter<Istd> = new EventEmitter<Istd>()

  trackById(index: number, std: Istd) {
    return std.stdId;
  }
  constructor(private _matdialog: MatDialog, private _snackBar: MatSnackBar) {}

  ngOnInit(): void {}

   onRemove(std: Istd) {
    let matConfig = new MatDialogConfig();
    matConfig.width = '500px';
    matConfig.data = `Are you sure to remove this student information!!!`;

    let matDialogRef = this._matdialog.open(GetConfirmComponent,matConfig);
    matDialogRef.disableClose = true;
    matDialogRef.afterClosed().subscribe((flag) => {
      if (flag) {
        let getIndex = this.stdInfo.findIndex((s) => s.stdId === std.stdId);
        console.log(getIndex);
        // this.stdInfo.splice(getIndex, 1);
         this.emitRemoveStd.emit(std.stdId);
        this._snackBar.open(
          `The student information is removed successfully !!!`,
          'Close',
          {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000,
          }
        );
      }
    });
  }


  onEdit(std : Istd){
    this.emitEditStd.emit(std)

  }
}
