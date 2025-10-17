import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({ selector: '[appPerformanceHighlight]' })
export class PerformanceHighlightDirective implements OnChanges {
  @Input() appPerformanceHighlight!: boolean;

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    this.el.nativeElement.style.backgroundColor = this.appPerformanceHighlight ? '#d4edda' : '';
  }
}

