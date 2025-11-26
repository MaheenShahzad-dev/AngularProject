import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { ReviewsComponent } from './pages/reviews/reviews.component';
import { LoginComponent } from './pages/login/login.component';
import { UserComponent } from './pages/user/user.component';
import { PipesComponent } from './pages/pipes/pipes.component';
import { SignalComponent } from './pages/signal/signal.component';
import { TableComponent } from './pages/table/table.component';
import { CardsComponent } from './pages/cards/cards.component';
import { TailwindStylingComponent } from './pages/tailwind-styling/tailwind-styling.component';
import { AnimationsComponent } from './pages/animations/animations.component';

const routes: Routes = [

  {path:'' , redirectTo: 'home' ,pathMatch:'full'},
  {path : 'home' , component:HomeComponent , title:"homepage"},
  {path: 'about' , component:AboutComponent , title:"AboutPage"},
  {path:'contact' , component:ContactComponent, title : "contactpage"},
  {path:'reviews' , component:ReviewsComponent, title : "contactpage"},
  {path:'login' , component: LoginComponent , title: "Loginpage"},
  {path:'user' , component:UserComponent , title:"Userpage"},
{path:'pipes', component:PipesComponent ,title: " Pipes"},
{path:'signal' , component:SignalComponent ,title:"signal"},
{path:'table' , component:TableComponent ,title:"table"},
{path:'card' , component:CardsComponent ,title:"card"},
{path:'tailwind' , component:TailwindStylingComponent ,title:"tailwind"},
{path:'animations' , component:AnimationsComponent ,title:"animations"},
  {path: '**' , component: NotfoundComponent ,title :"NoFound"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
