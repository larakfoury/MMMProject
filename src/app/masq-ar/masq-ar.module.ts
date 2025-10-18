import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MasqArRoutingModule } from './masq-ar-routing.module';
import { MasqArComponent } from './masq-ar.component';


@NgModule({
  declarations: [
    MasqArComponent
  ],
  imports: [
    CommonModule,
    MasqArRoutingModule
  ]
})
export class MasqArModule { }
