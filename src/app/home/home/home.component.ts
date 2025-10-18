import { Component, OnInit, AfterViewInit  } from '@angular/core';
import { UserService } from '../../user.service';

declare function init(): void;
declare function changeDirection(langKey: any): void;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent  implements OnInit, AfterViewInit  {
  title = 'Home';
  constructor(private userService: UserService) {
 
  }

  formdata: any[] = [];

  ngOnInit() : void {
    this.userService.getData().subscribe(data => {
      this.formdata = data;
    });

  }

  ngAfterViewInit() {
    // Directly execute JavaScript code after view initialization

  }
}
