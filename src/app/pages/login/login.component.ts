import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginFoam: FormGroup;
  constructor(private fb: FormBuilder) {
    this.loginFoam = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    })
  }


  Submit() {
    if (this.loginFoam.valid) {
      console.log(this.loginFoam.value)
    }
    else {

      this.loginFoam.markAllAsTouched()
    }
  }
}
