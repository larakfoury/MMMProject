import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home/home.component';
import { LoginComponent } from './login/login/login.component';
import { ConfigComponent } from './config/config/config.component';
import { HomeArComponent } from './home-ar/home-ar.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'config', component: ConfigComponent },
  { path: 'home_ar', component: HomeArComponent },
  { path: 'config_ar', loadChildren: () => import('./config-ar/config-ar.module').then(m => m.ConfigArModule) },
  { path: 'masq_ar', loadChildren: () => import('./masq-ar/masq-ar.module').then(m => m.MasqArModule) },
  { path: 'indicator-config', loadChildren: () => import('./indicator-config/indicator-config.module').then(m => m.IndicatorConfigModule) },
];

@NgModule({
  declarations: [
    HomeArComponent
  ],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
