import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { InvestmentFormComponent } from './investment-form.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared.module';

@NgModule({
  declarations: [InvestmentFormComponent],
  imports: [
    SharedModule,
    ReactiveFormsModule,
    RouterModule.forChild([{ path: '', component: InvestmentFormComponent }])
  ]
})
export class InvestmentModule {}
