import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndicatorConfigComponent } from './indicator-config.component';

const routes: Routes = [{ path: '', component: IndicatorConfigComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IndicatorConfigRoutingModule { }
