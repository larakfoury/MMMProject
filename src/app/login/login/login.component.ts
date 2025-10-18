import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../user.service';
import { response } from 'express';
import { Observable } from 'rxjs';
import { ScriptLoaderService } from '../../home-ar/script-loader.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  users: any[] = [];
  user='';
  

  username: string = '';  // Bound to the input field
  password: string = '';  // Bound to the input field

  loginForm: FormGroup= new FormGroup({
      username: new FormControl(''),  // Default value for 'username' input
      password: new FormControl('')      // Default value for 'email' input
  });
  submittedData: any;
  constructor(private router: Router, private fb: FormBuilder, private userService: UserService, private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object) {
 
  }

  isAuthenticated: any[] = [];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scriptLoader.loadScripts();
    }
    this.userService.getUsers().subscribe(data => {
      this.users = data;
      this.username = this.users[0].user_name;
      this.password = this.users[0].password;
    });
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

  }

  onSubmit(): void {
    this.submittedData = this.loginForm.value;
    this.username = this.submittedData.username;
    this.password = this.submittedData.password;

    this.userService.isAuthenticated(this.username, this.password).subscribe({
      next: (response) => {
        console.log(response);
        if(Array.isArray(response) && response.length != 0 && response[0]["isAdmin"] === true){
          this.router.navigate(['config_ar']);
          }else{
            window.location.href = '/home_ar';
            /* this.router.navigate(['home_ar']).then(() => {
              // Wait for navigation to complete, then reload the page
              window.location.reload();
            });*/
          }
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

}
