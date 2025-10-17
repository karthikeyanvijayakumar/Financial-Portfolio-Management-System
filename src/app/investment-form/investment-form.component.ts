import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { InvestmentStore } from '../models/investment.store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-investment-form',
  templateUrl: './investment-form.component.html',
  styleUrls: ['./investment-form.component.css']
})
export class InvestmentFormComponent {

  investmentForm = this.fb.group({
    assetType: ['', Validators.required],
    quantity: ['', [Validators.required, Validators.min(1)]],
    purchasePrice: ['', [Validators.required, Validators.min(0.01)]],
    purchaseDate: ['', Validators.required]
  });

  constructor (
    private fb: FormBuilder, 
    private store: InvestmentStore,
    private router: Router
    ) {}

onSubmit() {
  if (this.investmentForm.valid) {
    const formValue = this.investmentForm.value;
    const investment = {
      assetType: formValue.assetType!,                
      quantity: Number(formValue.quantity),          
      purchasePrice: Number(formValue.purchasePrice),
      purchaseDate: formValue.purchaseDate!
    };

    this.store.addInvestment(investment);
    // this.investmentForm.reset();
    this.router.navigate(['/dashboard']);
  }
}

}

