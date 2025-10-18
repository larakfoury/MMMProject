import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IndicatorConfigRoutingModule } from './indicator-config-routing.module';
import { IndicatorConfigComponent } from './indicator-config.component';


@NgModule({
  declarations: [
    IndicatorConfigComponent
  ],
  imports: [
    CommonModule,
    IndicatorConfigRoutingModule
  ]
})
export class IndicatorConfigModule { }
