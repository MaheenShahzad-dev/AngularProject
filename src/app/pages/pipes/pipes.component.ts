import { Component } from '@angular/core';
import { EmailValidator } from '@angular/forms';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {

  today = new Date()
  price = 188.99
  user = {name : "Aliza"}
  search = ''
  User = [

   { name : 'aliza' , email : "aliza@gmail.com"},
   {name : 'alyana' , email: "alyana@gmail.com"}
  ]

}
