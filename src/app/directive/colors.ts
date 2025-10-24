import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appColors]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class Colors {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.color = 'blue';
  }
  onMouseEnter() {
    this.el.nativeElement.style.color = 'red';
  }
  onMouseLeave() {
    this.el.nativeElement.style.color = 'blue';
  }
}
