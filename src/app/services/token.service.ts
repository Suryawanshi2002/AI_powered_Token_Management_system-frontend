import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Token } from '../models/token.model';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private apiUrl = 'http://localhost:8080/api/tokens';

  constructor(private http: HttpClient) { }

  bookToken(token: Token): Observable<Token> {
    return this.http.post<Token>(`${this.apiUrl}/book`, token);
  }

  getToken(tokenNumber: string): Observable<Token> {
    return this.http.get<Token>(`${this.apiUrl}/${tokenNumber}`);
  }

  getUserTokens(userId: number): Observable<Token[]> {
    return this.http.get<Token[]>(`${this.apiUrl}/user/${userId}`);
  }

  updateTokenStatus(tokenId: number, status: string): Observable<Token> {
    return this.http.put<Token>(`${this.apiUrl}/${tokenId}/status?status=${status}`, {});
  }
}
