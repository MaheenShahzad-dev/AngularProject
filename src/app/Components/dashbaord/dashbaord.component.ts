

import { Component } from '@angular/core';

interface User{
  name : string,
  email : string,
  number : string,
}


@Component({
  selector: 'app-dashbaord',
  templateUrl: './dashbaord.component.html',
  styleUrl: './dashbaord.component.css'
})

export class DashbaordComponent {

users:User[]=[
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
  {name:"Maheen" , email:"maheen@gmail.com" , number:"+9212345689"},
]

}
