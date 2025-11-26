import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SignalService {

  constructor() {

   }
   count = signal(0)
   increment(){
 
     this.count.update(c => c + 1)
   }
   reset(){
     this.count.set(0)
   }
}
