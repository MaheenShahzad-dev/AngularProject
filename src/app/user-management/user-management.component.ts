import { Component } from '@angular/core';
import{UsersService} from '../Services/UserManagement/users.service'
@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent {
constructor(public user:UsersService){}
name="";
email="";
phone="";
message="";
add(){
    if(!this.name || !this.email || !this.message || !this.phone){
   alert("Please fill out all the fields");
   return;
  }
  const newId=this.user.getNextId()
  const newUser={Id:newId,Name:this.name, Email:this.email , Phone:this.phone , Message:this.message}
  this.user.AddUsers(newUser);

  this.name="";
 this.email="";
  this.phone="";
  this.message="";
}
uname="";
uemail="";
uphone="";
umessage="";
uid=0;
edit(id:number, email:string, name:string, phone:string, message:string){
  this.uname=name;
  this.uemail=email;
  this.umessage=message;
  this.uphone=phone;
  this.uid=id;


}
Update(){
  if(!this.uid || !this.uname || !this.uemail || !this.umessage || !this.uphone){
    alert("Please fill out all the fields");
    return;
}
const uUser={Id:this.uid,Name:this.uname, Email:this.uemail , Phone:this.uphone , Message:this.umessage}
  this.user.EditUsers(this.uid,uUser);

  this.uname="";
 this.uemail="";
  this.uphone="";
  this.umessage="";
}
}
