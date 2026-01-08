import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-child2',
  templateUrl: './child2.component.html',
  styleUrls: ['./child2.component.scss']
})
export class Child2Component implements OnInit {

  constructor() { }

   mssg : string = "Have to be courageous";

  @Output() emitMssg :  EventEmitter<string> = new EventEmitter<string>()

  ngOnInit(): void {
    this.emitMssg.emit(this.mssg)
  }

 

}
