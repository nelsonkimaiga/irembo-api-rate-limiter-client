import { Component } from '@angular/core';
import { ApiService } from './api.service';
import { HttpErrorResponse } from '@angular/common/http';

interface LogEntry {
  timestamp: string;
  status: number;
  message: string;
  cssClass: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'API Rate Limiter';
  log: LogEntry[] = [];
  public readonly PER_MINUTE_LIMIT = 10;

  constructor(private apiService: ApiService) { }

   sendRequest() {
    this.log = [];
    this.apiService.sendNotification().subscribe({
      next: (response) => {
        this.addLogEntry(
          response.status,
          response.body.message,
          'success'
        );
      },
      error: (error: HttpErrorResponse) => {
        let message = `BLOCKED: API Error - ${error.error.message || error.statusText}`;
        let logType = 'error';

        if (error.status === 429) {
          message = `BLOCKED: Rate Limit Exceeded. Try again later.`;
        } else if (error.status === 401) {
          message = `Unauthorized. Invalid API Key.`;
          logType = 'warning';
        } else if (error.status === 500) {
          message = `BLOCKED: Internal Server Error (500). Check Redis connection.`;
        }

        this.addLogEntry(
          error.status,
          message,
          logType
        );
      }
    });
  }

  private addLogEntry(status: number, message: string, cssClass: string) {
    this.log.unshift({
      timestamp: new Date().toLocaleTimeString(),
      status: status,
      message: message,
      cssClass: cssClass
    });
    if (this.log.length > 50) {
      this.log.pop();
    }
  }
}