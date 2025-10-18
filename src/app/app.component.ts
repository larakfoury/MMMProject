import { Component, OnInit } from '@angular/core';
import { ApiService } from './api.service';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'my-angular-app';
  data: any;
  users: any;

  constructor(private apiService: ApiService, private userService: UserService) {}

  ngOnInit(): void {
    this.apiService.getData().subscribe(response => {
      this.data = response;
      // console.log(this.data);
    });

    this.userService.getUsers().subscribe(response => {
      this.users = response;
      // console.log(this.data);
    });
  }
}
