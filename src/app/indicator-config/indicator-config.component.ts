import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../user.service';

@Component({
  selector: 'app-indicator-config',
  templateUrl: './indicator-config.component.html',
  styleUrl: './indicator-config.component.css'
})
export class IndicatorConfigComponent {
  indicatorconfigForm: FormGroup= new FormGroup({});

  constructor(private fb: FormBuilder, private userService: UserService) {
 
  }
  data = [
    { country: 'المملكة العربية السعودية', category: 'الخليج العربي', categoryType: 'جيوغرافي' },
    { country: 'سوريا', category: 'الشرق الأوسط', categoryType: 'بلد في صراع' },
    { country: 'السودان', category: 'اقتصاد', categoryType: 'بلد منخفض الدخل' },
    { country: 'الغابون', category: 'low land area', categoryType: 'جيوغرافي' },
    // Add more data as needed
  ];

  categories = ['الخليج العربي', 'الشرق الأوسط', 'low land area', 'بلد منخفض الدخل', 'بلد في صراع'];
  categoryTypes = ['جيوغرافي', 'اقتصاد', 'سياسي'];

  formdata: any[] = [];
  countryname = '';
  list: any[] = [];
  language = '2';
  submittedData: any;

  ngOnInit(): void {
    this.userService.getCountryCategoryListDB(this.language).subscribe({
      next: (response) => {
        console.log(response);
        this.indicatorconfigForm = this.fb.group({
          countryname: [response[0].countryname, Validators.required],
          category: [response[0].categoryname, Validators.required],
          categoryType: ['', Validators.required],
          list: response
        });
        this.countryname = response[0].countryname;
        this.list = response;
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

  onSubmit(): void {
    if (this.indicatorconfigForm.valid) {
      console.log(this.indicatorconfigForm.value);
      this.submittedData = this.indicatorconfigForm.value;
      this.userService.insertCountryCategoryDB(this.submittedData.countryname.value, this.submittedData.categoryType.value)
    } else {
      console.log('Form is invalid');
    }
  }
}
