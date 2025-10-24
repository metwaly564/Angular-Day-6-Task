import { Component, inject, input, output } from '@angular/core';
import { Iuser } from '../iuser';
import { Router, RouterLink } from '@angular/router';
import { Usersserv } from '../usersserv';
import { Colors } from '../../directive/colors';

@Component({
  selector: 'app-usercard',
  imports: [Colors, RouterLink],
  templateUrl: './usercard.html',
  styleUrl: './usercard.css',
})
export class Usercard {
  userInput = input.required<Iuser>();
  router = inject(Router);
  userService = inject(Usersserv);
  onUserClick = output<Iuser>();

  addToSelectedUser(user: Iuser) {
    this.userService.setUserSignal(user);
  }
  goToUserdtl(id: number) {
    this.router.navigate(['/userdtl', id]);
  }
  userclicked(user: Iuser) {
    this.onUserClick.emit(user);
    // console.log(user);
  }
}
