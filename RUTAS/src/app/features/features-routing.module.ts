import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { Home } from './components/home/home';
import { PostComponent } from './components/post-component/post-component';
import { authGuard } from '../core/guardians/auth-guardia-guard';

const routes: Routes = [
  { path: "", component: Home },
  { path: "posts", component: PostComponent, canActivate: [authGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeaturesRoutingModule { }