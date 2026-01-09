import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { Child2Component } from './shared/components/child2/child2.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { StudentDashboardComponent } from './shared/components/student-dashboard/student-dashboard.component';
import { StudentListComponent } from './shared/components/student-list/student-list.component';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';


@NgModule({
  declarations: [
    AppComponent,
    Child2Component,
    TodoListComponent,
    TodoFormComponent,
    TodoDashboardComponent,
    GetConfirmComponent,
    StudentDashboardComponent,
    StudentListComponent,
    StudentFormComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
