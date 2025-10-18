import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasqArComponent } from './masq-ar.component';

const routes: Routes = [{ path: '', component: MasqArComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasqArRoutingModule { }
