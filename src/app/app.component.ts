import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'outputDeco';

  message:string ='';

  getMssg(mssg: string) {
    console.log(mssg);
    this.message = mssg;
  }
}
