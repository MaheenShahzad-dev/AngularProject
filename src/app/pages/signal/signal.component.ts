import { Component, signal } from '@angular/core';
import { SignalService } from '../../Services/signal.service';

@Component({
  selector: 'app-signal',
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {

 constructor(public counter : SignalService){
  
 }
}
