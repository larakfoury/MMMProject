import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeArComponent } from './home-ar.component';

const routes: Routes = [{ path: 'home_ar', component: HomeArComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeArRoutingModule { }
