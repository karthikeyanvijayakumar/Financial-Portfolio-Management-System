import { InvestmentStore } from './investment.store';

describe('InvestmentStore', () => {
  let store: InvestmentStore;

  beforeEach(() => store = new InvestmentStore());

  it('should add investment', () => {
    store.addInvestment({ assetType: 'Stock', quantity: 10, purchasePrice: 100, purchaseDate: '2025-01-01' });
    store.investments$.subscribe(data => expect(data.length).toBe(1));
  });

  it('should mark investment as done', () => {
    store.addInvestment({ assetType: 'Bond', quantity: 5, purchasePrice: 200, purchaseDate: '2025-01-02' });
    store.markAsDone(0);
    store.investments$.subscribe(data => expect(data[0].done).toBeTrue());
  });
});
