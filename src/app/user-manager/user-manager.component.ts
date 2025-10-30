import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
  image: string;
}

@Component({
  imports: [FormsModule,ReactiveFormsModule , CommonModule],
  selector: 'app-user-manager',
  templateUrl: './user-manager.component.html',
  styleUrls: ['./user-manager.component.css']
})
export class UserManagerComponent implements OnInit {

  users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@mail.com', image: 'https://i.pravatar.cc/150?img=1' },
    { id: 2, name: 'Bob', email: 'bob@mail.com', image: 'https://i.pravatar.cc/150?img=2' },
    { id: 3, name: 'Charlie', email: 'charlie@mail.com', image: 'https://i.pravatar.cc/150?img=3' }
  ];

  filteredUsers: User[] = [...this.users];
  searchControl = new FormControl('');
  editingUser: User | null = null;
  newUser: Partial<User> = {};

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
       .subscribe(term => this.applyFilter(term ?? ''));
  }

  applyFilter(term: string) {
    const lower = term.toLowerCase();
    this.filteredUsers = this.users.filter(u =>
      u.name.toLowerCase().includes(lower) ||
      u.email.toLowerCase().includes(lower)
    );
  }

  addUser() {
    if (!this.newUser.name || !this.newUser.email || !this.newUser.image) return;
    const id = Math.max(...this.users.map(u => u.id)) + 1;
    const user: User = { ...(this.newUser as User), id };
    this.users.push(user);
    this.filteredUsers = [...this.users];
    this.newUser = {};
  }

  editUser(user: User) {
    this.editingUser = { ...user };
  }

  saveEdit() {
    if (!this.editingUser) return;
    const index = this.users.findIndex(u => u.id === this.editingUser!.id);
    if (index > -1) this.users[index] = { ...this.editingUser };
    this.filteredUsers = [...this.users];
    this.editingUser = null;
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    this.filteredUsers = [...this.users];
  }
}
