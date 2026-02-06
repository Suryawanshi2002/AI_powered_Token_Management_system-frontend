import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AIQuery {
  query: string;
  serviceId?: number;
  userContext?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AiAgentService {
  private apiUrl = 'http://localhost:8080/api/ai-agent';

  constructor(private http: HttpClient) { }

  askAgent(query: AIQuery): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/ask`, query);
  }

  healthCheck(): Observable<string> {
    return this.http.get<string>(`${this.apiUrl}/health`);
  }
}
