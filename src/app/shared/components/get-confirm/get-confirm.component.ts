import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {

  getMssg  !: string

  constructor(
    // a matdialog which we open in list.ts here we say that
    private _matDialogRef : MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg : string
  ) {
      this.getMssg = msg
   }

  ngOnInit(): void {
  }

  onClose(flag:boolean){
    this._matDialogRef.close(flag)
  }

}
