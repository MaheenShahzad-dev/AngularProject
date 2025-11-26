import { Component } from '@angular/core';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css',
  
})
export class CardsComponent {
 del(){
  Swal.fire({
    title: 'Error!',
    text: 'Do you want to continue',
    icon: 'error',
    confirmButtonText: 'Cool'
  })  


}
}
