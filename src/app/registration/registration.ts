
import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class RegistrationComponent {

  showPopup = false;
  submitted = false;

  registrationForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.registrationForm = this.fb.group({

      name: ['', Validators.required],

      surname: ['', Validators.required],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      userId: ['', Validators.required],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(12),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/
          )
        ]
      ],

      confirmPassword: ['', Validators.required]

    }, {
      validators: this.passwordMatchValidator
    });

  }

  // Password matching validation

  passwordMatchValidator(
    form: AbstractControl
  ): ValidationErrors | null {

    const password = form.get('password')?.value;
    const confirmPassword =
      form.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };

  }

  // Open popup

  openPopup() {
    this.showPopup = true;
    this.submitted = false;
    this.registrationForm.reset();
  }

  // Close popup

  closePopup() {
    this.showPopup = false;
  }

  // Submit registration

  onSubmit() {

    if (this.registrationForm.invalid) {

      this.registrationForm.markAllAsTouched();
      return;

    }

    this.submitted = true;

    console.log('Registration Details:',
      this.registrationForm.value);

  }

}
