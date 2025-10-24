import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { AsyncPipe, JsonPipe } from '@angular/common';
import { Usersserv } from '../usersserv';

@Component({
  selector: 'app-userdtl',
  imports: [JsonPipe, AsyncPipe],
  templateUrl: './userdtl.html',
  styleUrl: './userdtl.css',
})
export class Userdtl {
  activetrout = inject(ActivatedRoute);
  //userId = this.activetrout.snapshot.params['id'];
  userId = 0;
  userdata: any;
  userserv = inject(Usersserv);
  x = this.activetrout.params.subscribe((params) => {
    this.userId = params['id'];
    this.userserv.getUserById(this.userId).subscribe((data) => {
      this.userdata = data.user;
      console.log(this.userdata);
    });
  });

  // ngOnInit() {
  //   this.activetrout.params.subscribe((params) => {
  //     console.log(params);
  //     this.userId = params['id'];
  //     this.userdata = this.userserv.getUserById(this.userId);
  //   });
  // }
}
