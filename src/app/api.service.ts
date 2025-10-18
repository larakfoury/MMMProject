import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:5002/api/userdata';  // URL to Flask API
  private apiUrldata = 'http://localhost:5002/api/data';  // URL to Flask API
  private validateUrl = 'http://localhost:5002/api/validatedata';  // URL to Flask API

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getData(): Observable<any> {
    return this.http.get<any>(this.apiUrldata);
  }

  isAuthenticated(param1: string, param2: string): Observable<boolean> {
    return this.http.post<any>(this.validateUrl, {
      params: {
        username: param1,
        password: param2
      }
  }).pipe(
      map((response: any) => {
        // Assuming your API response contains a field that determines authentication status
        return response.isAuthenticated;  // This should be a boolean value
      })
    );
  }

}
