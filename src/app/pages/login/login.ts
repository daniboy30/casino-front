import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { AuthLoginRequest } from '../../shared/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  loginForm;
  loading = false;
  error = '';
  fieldErrors: Record<string, string> = {};
  registered = false; // para mostrar el mensaje de éxito

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.nonNullable.group({
      email: [''],
      password: [''],
    });

    this.route.queryParams.subscribe((params) => {
      if (params['registered'] === 'true') {
        this.registered = true;
        setTimeout(() => {
          this.registered = false; // Solo borra el mensaje localmente
        }, 2000); // o el tiempo que quieras mostrar el mensaje
      }
    });
  }

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.fieldErrors = {};

    const loginData: AuthLoginRequest = this.loginForm.getRawValue();

    this.auth.login(loginData).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/lobby']);
      },
      error: (err) => {
        this.loading = false;
        const data = err.error?.data;
        if (data?.code === 'E_VALIDATION_ERROR' && Array.isArray(data.messages)) {
          for (const m of data.messages) {
            this.fieldErrors[m.field] = m.message;
          }
        } else {
          this.error = err.error?.message || 'Error al iniciar sesión';
        }
      },
    });
  }
}
