import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-user-event',
  imports: [],
  templateUrl: './user-event.html',
  styleUrl: './user-event.css',
})
export class UserEvent {
  printstr() {
    console.log('hello from user event component');
  }
  printData(value: string) {
    console.log(value);
  }
  printData2(event: any) {
    console.log(event);
  }
  userArray: string[] = [];
  addUser(value: string) {
    this.userArray.push(value);
  }
  removeUser(index: number) {
    console.log(index);
  }
  //#region signal

  count = signal(0);
  increment() {
    this.count.update((val) => val + 1);
  }
  decrement() {
    this.count.update((val) => val - 1);
  }
  useSignal() {
    setInterval(() => {
      this.count.update((val) => val + 1);
    }, 1000);
  }
  constructor() {
    effect(() => {
      console.log('The current count is: ', this.count());
    });
  }
  // data = );

  //#endregion
}
