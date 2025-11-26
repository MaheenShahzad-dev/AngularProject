import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
interface user{
  name:string,
  email:string,
  role:string,
  address:string
}
const Users:user[]=[
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
  {name:"Maheen",email:"maheen@gmail.com",role:"User",address:"ABC ROAD KARACHI"},
]
@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
displayedColumns:string[]=["name","email","role","address"];
dataSource=new MatTableDataSource<user>(Users);
@ViewChild (MatPaginator)Paginator!:MatPaginator;
ngAfterViewInit(){
  this.dataSource.paginator=this.Paginator;
}
}
