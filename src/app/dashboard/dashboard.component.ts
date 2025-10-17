import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CategoryScale, Chart, Legend, LinearScale, LineController, LineElement, PointElement, Title, Tooltip } from 'chart.js';
import { Subscription } from 'rxjs';
import { Investment, InvestmentStore } from '../models/investment.store';

Chart.register(LineController, LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy, AfterViewInit {
  investments: Investment[] = [];
  chart!: Chart;
  subscription!: Subscription;

  @ViewChild('portfolioChart') portfolioChart!: ElementRef<HTMLCanvasElement>;

  constructor(public store: InvestmentStore) {}

  ngOnInit() {
    this.subscription = this.store.investments$.subscribe(data => {
      this.investments = data;
      if (this.chart) {
        this.updateChart();
      }
    });
  }

  ngAfterViewInit() {
    this.createChart();
    this.updateChart();
  }
  
  createChart() {
  if (!this.portfolioChart || this.chart) return;
  const ctx = this.portfolioChart.nativeElement.getContext('2d');
  if (!ctx) return;

  this.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [], 
      datasets: [
        {
          label: 'Investment Quantity', 
          data: [], 
          borderColor: 'blue',
          fill: false,
          tension: 0.1,
          pointRadius: 6,
          pointHitRadius: 10
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Purchase Date'
          },
          type: 'category', 
          offset: true 
        },
        y: {
          title: {
            display: true,
            text: 'Quantity'
          },
          beginAtZero: true
        }
      }
    }
  });
}

  updateChart() {
    if (!this.chart) return;
    const labels = this.investments.map(inv => inv.purchaseDate);
    const data = this.investments.map(inv => inv.quantity); 
    this.chart.data.labels = labels;
    this.chart.data.datasets[0].data = data;
    this.chart.update();
  }
  
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    if (this.chart) {
      this.chart.destroy();
    }
  }
}



