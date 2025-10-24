import { Component } from '@angular/core';
import { ComB } from '../com-b/com-b';

@Component({
  selector: 'app-com-a',
  imports: [ComB],
  templateUrl: './com-a.html',
  styleUrl: './com-a.css',
})
export class ComA {
  userData = [
    { id: 1, name: 'ahmed', age: 50 },
    { id: 2, name: 'mohamed', age: 30 },
    { id: 3, name: 'sara', age: 25 },
  ];
}
