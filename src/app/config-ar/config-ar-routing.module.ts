import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigArComponent } from './config-ar.component';

const routes: Routes = [{ path: '', component: ConfigArComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfigArRoutingModule { }
