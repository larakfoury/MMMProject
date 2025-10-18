import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormControl} from '@angular/forms';


@Component({
  selector: 'app-masq-ar',
  templateUrl: './masq-ar.component.html',
  styleUrl: './masq-ar.component.css'
})
export class MasqArComponent implements OnInit {

  constructor(private fb: FormBuilder, private userService: UserService, private router:Router) {
 
  }
  masqForm: FormGroup= new FormGroup({
    username: new FormControl(''),  // Default value for 'username' input
    password: new FormControl('')      // Default value for 'email' input
});

  ngOnInit(): void {
    this.userService.getUsers().subscribe(data => {

    });
    this.masqForm = this.fb.group({

    });

  }
  onSubmit(): void {
      this.router.navigate(['home_ar']);
  }
}
