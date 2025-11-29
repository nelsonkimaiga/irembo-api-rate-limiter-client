import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private API_KEY = 'CLIENT-API-KEY-123';
  private API_URL = 'http://localhost:8080/api/notify/send';

  constructor(private http: HttpClient) { }

  sendNotification(): Observable<any> {
    const headers = new HttpHeaders({
      'x-api-key': this.API_KEY,
      'Content-Type': 'application/json'
    });

    return this.http.get(this.API_URL, { headers, observe: 'response' });
  }
}