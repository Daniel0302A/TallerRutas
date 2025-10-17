import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBar } from './components/nav-bar/nav-bar';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    NavBar
  ],
  imports: [
    CommonModule, RouterModule
  ],
  exports: [
    NavBar
  ]
})
export class SharedModule { 
  constructor(){
    console.log("shared module funciona")
  }
}
