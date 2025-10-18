import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeArRoutingModule } from './home-ar-routing.module';
import { HomeArComponent } from './home-ar.component';
import { RouterModule, Routes  } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home_ar', component: HomeArComponent }
];

@NgModule({
  imports: [
    CommonModule,
    HomeArRoutingModule,
    [RouterModule.forRoot(routes)],
  ],
  providers: [],
  bootstrap: [HomeArComponent]
})
export class HomeArModule { }
