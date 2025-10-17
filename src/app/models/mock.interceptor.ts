import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable()
export class MockInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.endsWith('/investments') && req.method === 'GET') {
      const mockData = [
        { assetType: 'Stock', quantity: 10, purchasePrice: 100, purchaseDate: '2025-01-01' },
        { assetType: 'Bond', quantity: 5, purchasePrice: 200, purchaseDate: '2025-01-02' }
      ];
      return of(new HttpResponse({ status: 200, body: mockData }));
    }
    return next.handle(req);
  }
}
