import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'returnRate' })
export class ReturnRatePipe implements PipeTransform {
  transform(value: number): string {
    return `$${value.toFixed(2)}`;
  }
}

