import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class UserService {
  private apiUrl = 'http://localhost:5002/api/userdata';  // URL to Flask API
  private apiUrldata = 'http://localhost:5002/api/data';  // URL to Flask API
  private validateUrl = 'http://localhost:5002/api/validatedata';  // URL to Flask API
  private getCountryListUrl = 'http://localhost:5002/api/getCountryList';
  private getCountryCategoryList = 'http://localhost:5002/api/getCountryCategoryList'; 
  private insertCountryCategory = 'http://localhost:5002/api/insertCountryCategory'; 
  private insertIndicators = 'http://localhost:5002/api/insertIndicators'; 

  data = {   
    "username": '',
    "password": '',
    "language" : '',
    "countryid" : 0,
    "countrycategoryid":  0
  };

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getData(): Observable<any> {
    return this.http.get<any>(this.apiUrldata);
  }

  isAuthenticated(param1: string, param2: string): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'  // Setting the Content-Type header to application/json
    });
    this.data = {
        "username": param1,
        "password": param2,
        "language" : '' ,
        "countryid" : 0,
        "countrycategoryid":  0      
    };

    return this.http.post<any[]>(this.validateUrl, this.data,
      { headers: headers }
  );
  }

  getCountryCategoryListDB(language: string): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'  // Setting the Content-Type header to application/json
    });
    this.data = {
      "username": '',
      "password": '',
      "language" : language,
      "countryid" : 0,
      "countrycategoryid":  0    
    };
    return this.http.post<any[]>(this.getCountryCategoryList, this.data,  { headers: headers });
  }

   getCountryListDB(language: string): Observable<any[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'  // Setting the Content-Type header to application/json
    });
    this.data = {
      "username": '',
      "password": '',
      "language" : language,
      "countryid" : 0,
      "countrycategoryid":  0    
    };
    return this.http.post<any[]>(this.getCountryListUrl, this.data,  { headers: headers });
  }

  insertCountryCategoryDB(countryid: number, countrycategoryid: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'  // Setting the Content-Type header to application/json
    });
    this.data = {
      "username": '',
      "password": '',
      "language" : '',
      "countryid" : countryid,
      "countrycategoryid":  countrycategoryid    
    };
    return this.http.post<any>(this.insertCountryCategory, this.data,  { headers: headers });
  }

  insertIndicatorsDB(countryid: number, countrycategoryid: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'  // Setting the Content-Type header to application/json
    });
    this.data = {
      "username": '',
      "password": '',
      "language" : '',
      "countryid" : countryid,
      "countrycategoryid":  countrycategoryid    
    };
    return this.http.post<any>(this.insertCountryCategory, this.data,  { headers: headers });
  }
}