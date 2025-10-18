import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConfigArRoutingModule } from './config-ar-routing.module';
import { ConfigArComponent } from './config-ar.component';


@NgModule({
  declarations: [
    ConfigArComponent
  ],
  imports: [
    CommonModule,
    ConfigArRoutingModule
  ]
})
export class ConfigArModule { }
