import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  isAdmin = true;
  months = [
    'January',
    'Feburary',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  people: any[] = [
    { name: 'Douglas Pace', age: 35, country: 'MARS' },
    { name: 'Mcleod Mueller', age: 32, country: 'USA' },
    { name: 'Day Meyers', age: 21, country: 'UK' },
    { name: 'Aguirre Ellis', age: 34, country: 'UK' },
    { name: 'Cook Tyson', age: 32, country: 'USA' },
  ];
}
