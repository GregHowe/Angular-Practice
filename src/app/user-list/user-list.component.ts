import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  users : string[] = ['Alice', 'Bob', 'Charlie', 'Diana'];
  newUser: string = '';
  
  addUser() {
    if(this.newUser.trim()) {
      this.users.push(this.newUser.trim());
      this.newUser = '';
    } 
  }


}
