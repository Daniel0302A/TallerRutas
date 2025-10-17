import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from './components/home/home';
import { PostComponent } from './components/post-component/post-component';
import { SharedModule } from '../shared/shared-module';
import { FeaturesRoutingModule } from './features-routing.module'; // ← Importar el routing module

@NgModule({
  declarations: [
    Home,
    PostComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FeaturesRoutingModule  // ← Agregar aquí el routing module
  ]
})
export class FeaturesModule { 
  constructor(){
    console.log("feature funciona")
  }
}