import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-aliza',
  templateUrl: './aliza.component.html',
  styleUrl: './aliza.component.css'
})
export class AlizaComponent {
@Input() data = "";
  
  name = "Angular";
  ChangeName(){
      this.name = "Angular 17!"
  }

}

