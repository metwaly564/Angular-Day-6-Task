import { Component } from '@angular/core';
import { UserEvent } from '../user/user-event/user-event';

@Component({
  selector: 'app-inline-com',
  imports: [UserEvent],
  // templateUrl: './inline-com.html',
  // styleUrl: './inline-com.css'
  template: `<p>inline-com works! in typescript {{ title }}</p>
    <div>
      <app-user-event />
    </div>`,
  styles: [
    `
      p {
        color: blue;
      }
    `,
  ],
})
export class InlineCom {
  title: string = 'mido';
}
