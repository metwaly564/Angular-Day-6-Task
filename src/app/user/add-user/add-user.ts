import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  imageUrl: string;
}

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
  myform = new FormGroup({
    firstName: new FormControl('', [
      Validators.required, 
      Validators.minLength(5), 
      Validators.maxLength(10)
    ]),
    lastName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    imageUrl: new FormControl('', [Validators.required]),
  });

  savedUsers: User[] = [];
  nextId = 1;

  get firstName() {
    return this.myform.get('firstName') as FormControl;
  }

  get lastName() {
    return this.myform.get('lastName') as FormControl;
  }

  get email() {
    return this.myform.get('email') as FormControl;
  }

  get imageUrl() {
    return this.myform.get('imageUrl') as FormControl;
  }

  onSubmit() {
    if (this.myform.valid) {
      const newUser: User = {
        id: this.nextId++,
        firstName: this.firstName.value,
        lastName: this.lastName.value,
        email: this.email.value,
        imageUrl: this.imageUrl.value
      };
      
      this.savedUsers.push(newUser);
      this.myform.reset();
    }
  }

  deleteUser(id: number) {
    this.savedUsers = this.savedUsers.filter(user => user.id !== id);
  }
}
