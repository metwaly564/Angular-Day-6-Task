import { Component, contentChild, effect, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-com-b',
  imports: [],
  templateUrl: './com-b.html',
  styleUrl: './com-b.css',
})
export class ComB {
  // headEle = contentChild.required('headEle', { read: ElementRef });
  headEle = contentChild.required<ElementRef>('headEle');
  pdata = viewChild.required('pData', { read: ElementRef });
  ele = effect(() => {
    let p = this.headEle().nativeElement as HTMLParagraphElement;
    p.style.color = 'red';
    p.classList.add('border', 'border-2', 'border-danger');
    let pdataEle = this.pdata().nativeElement as HTMLParagraphElement;
    pdataEle.innerHTML = 'Hello from view child';
    pdataEle.style.color = 'green';
  });
}
