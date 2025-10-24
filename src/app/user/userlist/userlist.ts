import { Component, inject } from '@angular/core';
import { Usersserv } from '../usersserv';
import { Iuser } from '../iuser';
import { Usercard } from '../usercard/usercard';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TxtslicePipe } from '../../_pips/txtslice-pipe';

@Component({
  selector: 'app-userlist',
  imports: [Usercard, CommonModule, TxtslicePipe, AsyncPipe],
  templateUrl: './userlist.html',
  styleUrl: './userlist.css',
})
export class Userlist {
  userService = inject(Usersserv);
  userdata = this.userService.getUsers();
  dob = new Date();
  str = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga asperiores consequuntur non iure sint culpa repudiandae modi enim veritatis quis, vitae minima dicta vel quidem facilis quisquam possimus quasi ullam.`;
  //old way
  // constructor(private userService: Usersserv) {
  //   this.userService.getUsers();
  // }
  //get user data from card
  getUserData(user: Iuser) {
    console.log('data from output', user);
  }
}
