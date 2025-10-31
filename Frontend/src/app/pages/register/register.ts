import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
  
})
export class RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  loading = false;
  error: string | null = null;
  showPassword = false;


  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  togglePasswordVisibility() { // visualizar contrraseña
  this.showPassword = !this.showPassword;}

  onSubmit() {
    // Validaciones
    if (!this.username || !this.password) {
      this.error = 'Por favor completa todos los campos';
      alert(this.error);
      return;
    }

    // Validación de complejidad de contraseña
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[{\]};:'",<.>/?\\|`~]).{8,}$/;

    if (!passwordRegex.test(this.password)) {
      this.error = 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un carácter especial.';
      alert(this.error);
      return;
    }

    if (this.confirmPassword && this.password !== this.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      alert(this.error);
      return;
    }

    this.loading = true;
    this.error = null;

    this.auth.register({ username: this.username, password: this.password }).subscribe({
      next: (response) => {
        this.loading = false;
        alert('Usuario creado exitosamente!');
        // Auto-login después del registro
        localStorage.setItem('username', this.username);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.detail || 'Error al crear el usuario';
        alert(this.error);
      }
    });
  }
}
