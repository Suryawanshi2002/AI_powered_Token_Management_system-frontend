import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Queue } from '../models/queue.model';

@Injectable({
  providedIn: 'root'
})
export class QueueService {
  private apiUrl = 'http://localhost:8080/api/queue';

  constructor(private http: HttpClient) { }

  addToQueue(queue: Queue): Observable<Queue> {
    return this.http.post<Queue>(`${this.apiUrl}/join`, queue);
  }

  getQueueByService(serviceId: number): Observable<Queue[]> {
    return this.http.get<Queue[]>(`${this.apiUrl}/service/${serviceId}`);
  }

  getQueueByToken(tokenId: number): Observable<Queue> {
    return this.http.get<Queue>(`${this.apiUrl}/token/${tokenId}`);
  }

  markAsServed(queueId: number): Observable<Queue> {
    return this.http.put<Queue>(`${this.apiUrl}/${queueId}/served`, {});
  }

  getPendingCount(serviceId: number): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/${serviceId}/pending-count`);
  }
}
