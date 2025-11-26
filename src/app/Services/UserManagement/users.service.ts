import { computed, Injectable, signal } from '@angular/core';
import { single } from 'rxjs';
export interface User{
  Id:number,
  Name:string,
  Email:string,
  Phone:string,
  Message:string
}
@Injectable({
  providedIn: 'root'
})

export class UsersService {
users=signal<User[]>([]
);
loading=signal(false);
totalUsers=computed(()=>this.users().length);
AddUsers=(user:User)=>{
  this.users.update(u=>[...u,user])
}
EditUsers = (id: number, updatedUser: User) => {
  this.users.update(list => {
    const index = list.findIndex(u => u.Id === id);
    if (index !== -1) list[index] = updatedUser;
    return [...list]; 
  });

}
RemoveUser=(id:number)=>{
this.users.update(u=>u.filter(x=>x.Id!==id))
}

private nextId = 1;
getNextId(): number {
  return this.nextId++;
}
  constructor() { }
}
