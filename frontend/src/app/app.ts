import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Expense, Summary, Trend } from './expense.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, AfterViewInit {
  expenses: Expense[] = [];
  summary: Summary = {
    total_income: 0,
    total_expense: 0,
    balance: 0,
    categories: {}
  };

  newExpense: Expense = {
    description: '',
    amount: 0,
    type: 'expense',
    category: ''
  };

  editingExpenseId: number | null = null;
  chart: any;
  trendChart: any;
  selectedPeriod: string = 'monthly';

  constructor(private expenseService: ExpenseService) { }

  ngOnInit() {
    this.loadData();
  }

  ngAfterViewInit() {
    // Small delay to ensure the canvas is rendered
    setTimeout(() => {
      this.initChart();
      this.initTrendChart();
    }, 100);
  }

  loadData() {
    this.expenseService.getExpenses().subscribe(data => {
      this.expenses = data;
      this.updateChart();
    });

    this.expenseService.getSummary().subscribe(data => {
      this.summary = data;
      this.updateChart();
    });
  }

  submitExpense() {
    if (this.editingExpenseId) {
      this.expenseService.updateExpense(this.editingExpenseId, this.newExpense).subscribe(() => {
        this.resetForm();
        this.loadData();
      });
    } else {
      this.expenseService.addExpense(this.newExpense).subscribe(() => {
        this.resetForm();
        this.loadData();
      });
    }
  }

  editExpense(expense: Expense) {
    this.editingExpenseId = expense.id!;
    this.newExpense = { ...expense };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteExpense(id: number) {
    if (confirm('Are you sure you want to delete this entry?')) {
      this.expenseService.deleteExpense(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  resetForm() {
    this.editingExpenseId = null;
    this.newExpense = {
      description: '',
      amount: 0,
      type: 'expense',
      category: ''
    };
  }

  initChart() {
    const ctx = document.getElementById('expenseChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: [],
        datasets: [{
          data: [],
          backgroundColor: [
            '#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f59e0b', '#10b981'
          ],
          hoverOffset: 4,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              font: {
                family: "'Inter', sans-serif",
                size: 12
              }
            }
          }
        },
        cutout: '70%'
      }
    });

    this.updateChart();
  }

  updateChart() {
    if (!this.chart || !this.summary.categories) return;

    const labels = Object.keys(this.summary.categories);
    const data = Object.values(this.summary.categories);

    this.chart.data.labels = labels;
    this.chart.data.datasets[0].data = data;
    this.chart.update();
  }

  initTrendChart() {
    const ctx = document.getElementById('trendChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Income',
            data: [],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Expenses',
            data: [],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              font: {
                family: "'Inter', sans-serif",
                size: 12
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                return '$' + value;
              }
            }
          }
        }
      }
    });

    this.updateTrendChart();
  }

  updateTrendChart() {
    if (!this.trendChart) return;

    this.expenseService.getTrend(this.selectedPeriod).subscribe(data => {
      this.trendChart.data.labels = data.labels;
      this.trendChart.data.datasets[0].data = data.income;
      this.trendChart.data.datasets[1].data = data.expenses;
      this.trendChart.update();
    });
  }

  changePeriod(period: string) {
    this.selectedPeriod = period;
    this.updateTrendChart();
  }
}
