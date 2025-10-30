import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../dashboard.service';

@Component({
  selector: 'app-stats-widget',
  template: `
    <h4>Stats Widget</h4>
    <p>Total Posts: {{ total }}</p>
    <button (click)="refresh()">🔄 Refresh</button>
  `
})
export class StatsWidgetComponent implements OnInit {
  total = 0;
  constructor(private dashboard: DashboardService) {}

  ngOnInit() {
    this.dashboard.data$.subscribe(data => this.total = data.length);
  }

  refresh() {
    this.dashboard.refreshData();
  }
}
