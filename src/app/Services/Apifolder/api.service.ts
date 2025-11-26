import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private url = "https://jsonplaceholder.typicode.com/users"
  constructor(private http:HttpClient) {}
  getUser(){

    return this.http.get(this.url)
  }
  addUser(data:any){

    return this.http.post(this.url , data)
  }
}
