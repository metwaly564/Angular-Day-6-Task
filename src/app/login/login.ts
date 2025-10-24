import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  usedata = { username: '', password: '' };
  errorMessage = '';
  isLoading = false;

  constructor(private http: HttpClient, private router: Router) {}

  login(data: any) {
    if (data.username && data.password) {
      this.isLoading = true;
      this.errorMessage = '';
      
      // Check credentials against dummyjson.com/users
      this.http.get<User[]>('https://dummyjson.com/users').subscribe({
        next: (response: any) => {
          const users = response.users;
          const user = users.find((u: User) => 
            u.username === data.username && data.password === 'logantpass'
          );
          
          if (user) {
            // Store auth status in localStorage
            localStorage.setItem('auth', 'true');
            localStorage.setItem('user', JSON.stringify(user));
            this.isLoading = false;
            // Redirect to product list
            this.router.navigate(['/products']);
          } else {
            this.errorMessage = 'Invalid username or password';
            this.isLoading = false;
          }
        },
        error: (error) => {
          this.errorMessage = 'Login failed. Please try again.';
          this.isLoading = false;
          console.error('Login error:', error);
        }
      });
    }
  }
}
