import { Component, OnInit, AfterViewInit , ViewEncapsulation, NgZone } from '@angular/core';
import { UserService } from '../user.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ScriptLoaderService } from './script-loader.service';

@Component({
  selector: 'app-home-ar',
  templateUrl: './home-ar.component.html',
  styleUrl: './home-ar.component.css',
  encapsulation: ViewEncapsulation.None  // This disables encapsulation
})
export class HomeArComponent {
  title = 'Arabic';

  constructor(private router: Router, private fb: FormBuilder, private userService: UserService, private ngZone: NgZone, private scriptLoader: ScriptLoaderService) {
 
  }
  homeForm: FormGroup= new FormGroup({});
  formdata: any[] = [];
  list: any[] = [];
  group:any;
  goal:any;
  target:any;
  question:any;
  isupdated:any;
  desc: any;
  partner: any;
  code: any;

  ngOnInit(): void {
    this.scriptLoader.loadScripts();
    this.userService.getData().subscribe({
      next: (response) => {
        console.log(response);
        this.homeForm = this.fb.group({
          list: response
        });
        this.list = response;
        this.group = response[0].group;
        this.goal = response[0].goal;
        this.target = response[0].target;
        this.question = response[0].question;
        this.isupdated = response[0].isupdated;
        this.desc = response[0].desc;
        this.partner = response[0].partner;
        this.code = response[0].code;
      },
      error: (error) => {
        console.error(error);
      },
      complete: () => {
        console.log('Completed');
        
      }
    }
    );     
  }

  ngAfterViewInit() {
    // Directly execute JavaScript code after view initialization
    this.ngZone.run(() => {
      scrollTo(1,1);
    });
  }

}
