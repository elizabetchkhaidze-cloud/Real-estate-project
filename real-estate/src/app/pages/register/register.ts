import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, Highlight],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);
  private router = inject(Router);

  showPassword = false;
  error = signal('');

  form = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required],
      agree: [false, Validators.requiredTrue]
    },
    {
      validators: (g: AbstractControl) =>
        g.get('password')?.value === g.get('confirm')?.value ? null : { mismatch: true }
    }
  );

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error.set('');
    const { name, email, password } = this.form.value;
    try {
      await this.auth.register(name!, email!, password!);
      this.router.navigate(['/']);
    } catch (e: any) {
      this.error.set(
        e?.code === 'auth/email-already-in-use'
          ? 'This email is already registered'
          : 'Could not create account. Try again.'
      );
    }
  }
}