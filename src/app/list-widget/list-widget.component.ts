import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../dashboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-widget',
  imports: [CommonModule],
  template: `
    <h4>List Widget</h4>
    <ul>
      <li *ngFor="let item of posts | slice:0:5">{{ item.title }}</li>
    </ul>
  `
})
export class ListWidgetComponent implements OnInit {
  posts: any[] = [];

  constructor(private dashboard: DashboardService) {}

  ngOnInit() {
    this.dashboard.data$.subscribe(data => this.posts = data);
  }
}
