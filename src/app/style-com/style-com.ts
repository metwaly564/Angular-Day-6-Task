import { Component, ViewEncapsulation } from '@angular/core';
import { InlineCom } from '../inline-com/inline-com';

@Component({
  selector: 'app-style-com',
  imports: [],
  templateUrl: './style-com.html',
  styleUrl: './style-com.css',
  encapsulation: ViewEncapsulation.Emulated,
  standalone: true,
  host: {
    class: 'd-block border m-2 p-2 border-info border-2',
    'user-info': 'admin',
    '(click)': 'changColor()',
  },
})
export class StyleCom {
  imgsrc_f = 'img/f_n.jpg';
  imgsrc_m = 'img/m_n.jpg';
  is_male = false;
  pstyle = {
    color: this.is_male ? 'blue' : 'red',
    'font-size': this.is_male ? '30px' : '20px',
    'background-color': this.is_male ? 'lightblue' : 'lightpink',
  };
  changColor() {
    this.is_male = !this.is_male;
  }
}
