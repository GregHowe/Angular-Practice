import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {UserListComponent} from './user-list/user-list.component';
import {ProductListComponent} from './product-list/product-list.component';
import {UserSearchComponent} from './user-search/user-search.component';
import { HttpClientModule } from '@angular/common/http';
import {StatsWidgetComponent} from './stats-widget/stats-widget.component';
import {ListWidgetComponent} from './list-widget/list-widget.component';
import {UserManagerComponent} from './user-manager/user-manager.component'

@Component({
  selector: 'app-root',
  imports: [UserSearchComponent,  UserManagerComponent, HttpClientModule, StatsWidgetComponent, ListWidgetComponent, RouterOutlet,UserListComponent, ProductListComponent, UserSearchComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-app';
}
