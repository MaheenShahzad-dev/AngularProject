import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../Services/Apifolder/api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit{

  User : any = []
  userfoam : FormGroup

  constructor(private api:ApiService ,private fb:FormBuilder){

    this.userfoam = this.fb.group({

      name:['', Validators.required ],
      email:['', Validators.required , Validators.email],

      address : this.fb.group({

      street:['', Validators.required ],
      city:['', Validators.required ]

      })
    })
    
  }
  ngOnInit() {
    this.loadUser()
  }
  loadUser(){
    this.api.getUser().subscribe(res => this.User = res)
  }
  addUser(){

    this.api.addUser(this.userfoam.value).subscribe(res => this.User.push(res))
    this.userfoam.reset()
  }
}
