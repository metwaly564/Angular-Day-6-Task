import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'txtslice',
})
export class TxtslicePipe implements PipeTransform {
  transform(value: string, args: number): string {
    return value.slice(0, args) + '...';
  }
}
