import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private dataSubject = new BehaviorSubject<any[]>([]);
  data$ : Observable<any[]> = this.dataSubject.asObservable(); 
  
  constructor( private http: HttpClient ) {
    this.loadData();
   }

  loadData(){
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
    .subscribe(res => this.dataSubject.next(res));
  }

    refreshData(){
      this.loadData();
    }


}
