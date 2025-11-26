import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AlizaComponent } from './aliza/aliza.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { ReviewsComponent } from './pages/reviews/reviews.component';
import { REPL_MODE_STRICT } from 'node:repl';
import { LoginComponent } from './pages/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { UserComponent } from './pages/user/user.component';
import { PipesComponent } from './pages/pipes/pipes.component';
import { FilePipe } from './pages/file.pipe';
import { FilterPipe } from './pipes/filter.pipe';
import { SignalComponent } from './pages/signal/signal.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {MatCardModule} from  '@angular/material/card';
import {MatFormFieldModule} from  '@angular/material/form-field';
import {MatInputModule} from  '@angular/material/input';
import {MatSelectModule} from  '@angular/material/select';
import {MatCheckboxModule} from  '@angular/material/checkbox';
import {MatRadioModule} from  '@angular/material/radio';
import {MatDatepickerModule} from  '@angular/material/datepicker';
import {MatButtonModule} from  '@angular/material/button';
import { TableComponent } from './pages/table/table.component';
import {MatTableModule} from  '@angular/material/table';
import {MatPaginatorModule} from  '@angular/material/paginator';
import { CardsComponent } from './pages/cards/cards.component';
import { TailwindStylingComponent } from './pages/tailwind-styling/tailwind-styling.component';
import { DashbaordComponent } from './Components/dashbaord/dashbaord.component';
import { ServiceWorkerModule } from '@angular/service-worker';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { AnimationsComponent } from './pages/animations/animations.component';
import { UserManagementComponent } from './user-management/user-management.component';


@NgModule({
  declarations: [
    AppComponent,
    AlizaComponent,
    HomeComponent,
    AboutComponent,
    ContactComponent,
    NotfoundComponent,
    ReviewsComponent,
    LoginComponent,
    UserComponent,
    PipesComponent,
    FilePipe,
    FilterPipe,
    SignalComponent,
    TableComponent,
CardsComponent,
TailwindStylingComponent,
DashbaordComponent,
AnimationsComponent,
UserManagementComponent,



  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    BrowserAnimationsModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000'
    }),


































  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
