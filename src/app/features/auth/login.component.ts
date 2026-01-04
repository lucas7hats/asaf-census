import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['lucas7hats@gmail.com', [Validators.required, Validators.email]],
    password: ['admin', [Validators.required, Validators.minLength(6)]]
  });

  loading$ = this.authService.loading$;
  error: string | null = null;

  async onSubmit(): Promise<void> {
    if (!this.form.valid) return;

    this.error = null;
    try {
      await this.authService.login(this.form.value as any);
      this.router.navigate(['/admin/dashboard']);
    } catch (err: any) {
      this.error = err.message || 'Erreur de connexion';
    }
  }
}
