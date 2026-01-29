import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboard implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];
  searchText: string = '';
  loading: boolean = false;
  error: string = '';
  sortDirection: boolean = true;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {
    this.loading = true;

    this.userService.getUsers().subscribe({
      next: (res) => {
        console.log(res);
        this.users = res;
        this.filteredUsers = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load users';
        this.loading = false;
      }
    });
  }

  searchUser() {
    const text = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(text) ||
      user.email.toLowerCase().includes(text)
    );
  }

  sortBy(field: 'name' | 'company') {
    this.sortDirection = !this.sortDirection;

    this.filteredUsers.sort((a, b) => {
      const valueA = field === 'name' ? a.name : a.company.name;
      const valueB = field === 'name' ? b.name : b.company.name;

      return this.sortDirection
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });
  }

}
