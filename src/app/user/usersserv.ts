import { inject, Injectable, signal } from '@angular/core';
import { Iuser } from './iuser';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Usersserv {
  // private userlist: Iuser[] = [
  //   {
  //     id: 1,
  //     fname: 'Karn',
  //     lname: 'Yong',
  //     username: 'karn.yong@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=20',
  //   },
  //   {
  //     id: 2,
  //     fname: 'Ivy',
  //     lname: 'Cal',
  //     username: 'ivy.cal@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=19',
  //   },
  //   {
  //     id: 3,
  //     fname: 'Walter',
  //     lname: 'Beau',
  //     username: 'walter.beau@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=18',
  //   },
  //   {
  //     id: 4,
  //     fname: 'Gayla',
  //     lname: 'Bertrand',
  //     username: 'gayla.bertrand@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=17',
  //   },
  //   {
  //     id: 5,
  //     fname: 'Benjamin',
  //     lname: 'Chaz',
  //     username: 'benjamin.chaz@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=16',
  //   },
  //   {
  //     id: 6,
  //     fname: 'Delia',
  //     lname: 'Robin',
  //     username: 'delia.robin@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=15',
  //   },
  //   {
  //     id: 7,
  //     fname: 'Hector',
  //     lname: 'Graves',
  //     username: 'hector.graves@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=14',
  //   },
  //   {
  //     id: 8,
  //     fname: 'Diego',
  //     lname: 'Greene',
  //     username: 'diego.greene@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=13',
  //   },
  //   {
  //     id: 9,
  //     fname: 'Izzie',
  //     lname: 'Mooney',
  //     username: 'izzie.mooney@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=12',
  //   },
  //   {
  //     id: 10,
  //     fname: 'Romeo',
  //     lname: 'Garner',
  //     username: 'romeo.garner@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=11',
  //   },
  //   {
  //     id: 11,
  //     fname: 'Adrian',
  //     lname: 'Faisal',
  //     username: 'adrian.faisal@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=10',
  //   },
  //   {
  //     id: 12,
  //     fname: 'Katarina',
  //     lname: 'Aba',
  //     username: 'katarina.aba@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=9',
  //   },
  //   {
  //     id: 13,
  //     fname: 'Cat',
  //     lname: 'Chat',
  //     username: 'cat.chat@mecallapi.com',
  //     avatar: 'https://picsum.photos/200/300?random=8',
  //   },
  // ];
  private userSignal = signal<Iuser[]>([]);
  private http = inject(HttpClient);
  getUsers() {
    // return this.userlist;
    return this.http.get<Iuser[]>('https://www.melivecode.com/api/users');
  }
  getUserById(id: number) {
    // return signal(this.userlist.find((u) => u.id == id));
    //return  this.userlist.find((u) => u.id === id);
    return this.http.get<any>(`https://www.melivecode.com/api/users/${id}`);
  }
  getuserSignal() {
    return this.userSignal;
  }
  setUserSignal(newUserList: Iuser) {
    this.userSignal.update((users) => [...users, newUserList]);
    console.log(this.userSignal());
  }
  adduser(newUser: Iuser) {
    this.http.post<Iuser>('https://www.melivecode.com/api/users', newUser).subscribe((data) => {
      console.log('User added', data);
    });
  }
  updateUser(newUser: Iuser) {
    this.http
      .put<Iuser>(`https://www.melivecode.com/api/users`, newUser, {
        headers: { 'Content-Type': 'application/json' },
      })
      .subscribe((data) => {
        console.log('User updated', data);
      });
  }
}
