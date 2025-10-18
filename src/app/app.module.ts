import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeModule } from './home/home.module';
import { LoginModule } from './login/login.module';
import { ConfigModule } from './config/config.module';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { UserService } from './user.service';
import { IndicatorConfigModule } from './indicator-config/indicator-config.module';  // Import the service


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HomeModule,
    LoginModule,
    ConfigModule,
    IndicatorConfigModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch()),  // Enabling fetch API for HttpClient
    [UserService],
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
