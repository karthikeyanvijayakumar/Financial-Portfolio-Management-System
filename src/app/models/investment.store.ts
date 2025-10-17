import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Investment {
  assetType: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: string;
  done?: boolean;
}

@Injectable({ 
  providedIn: 'root' 
})

export class InvestmentStore {

  private investmentsSubject = new BehaviorSubject<Investment[]>([]);
  investments$: Observable<Investment[]> = this.investmentsSubject.asObservable();

  addInvestment(investment: Investment) {
    const current = this.investmentsSubject.value;
    this.investmentsSubject.next([...current, { ...investment, done: false }]);
  }

  markAsDone(index: number) {
    const current = this.investmentsSubject.value;
    current[index].done = true;
    this.investmentsSubject.next([...current]);
  }

}
