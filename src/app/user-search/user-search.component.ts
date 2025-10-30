import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

@Component({
  selector: 'app-user-search',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-search.component.html',
  styleUrl: './user-search.component.css'
})
export class UserSearchComponent implements OnInit  {
  searchControl = new FormControl('');
  results: any[] = [];

  constructor(private http: HttpClient) {}      

    ngOnInit() {
      this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(term => this.http.get<string[]>(`https://jsonplaceholder.typicode.com/users?name_like=${term}`))
      )
      .subscribe(data => this.results = data);
    }
}


