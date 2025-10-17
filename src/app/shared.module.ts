import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReturnRatePipe } from './return-rate.pipe';
import { PerformanceHighlightDirective } from './performance-highlight.directive';

@NgModule({
  declarations: [ReturnRatePipe, PerformanceHighlightDirective],
  imports: [CommonModule],
  exports: [ReturnRatePipe, PerformanceHighlightDirective, CommonModule]
})
export class SharedModule {}
