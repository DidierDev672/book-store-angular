import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BOOKSTORE_ENDPOINT_API } from '../global-variable';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpClientGenericService<T> {
  private http = inject(HttpClient);
  private URL: string = '';

  constructor() {
    this.URL = `${BOOKSTORE_ENDPOINT_API}`;
  }

  getAll(name_service: string): Observable<T> {
    return this.http.get<T>(`${this.URL}/${name_service}`).pipe(
      catchError((error) => {
        console.log(error);
        return throwError(() => error);
      })
    );
  }

  getById(name_service: string, id: number): Observable<T> {
    return this.http.get<T>(`${this.URL}/${name_service}/${id}`).pipe(
      catchError((error) => {
        console.log(error);
        return throwError(() => error);
      })
    );
  }

  createHttp(name_service: string, data: Object): Observable<T> {
    return this.http.post<T>(`${this.URL}/${name_service}`, data).pipe(
      catchError((error) => {
        console.log(error);
        return throwError(() => error);
      })
    );
  }

  deleteHttp(name_service: string, id: string): Observable<T> {
    return this.http.delete<T>(`${this.URL}/${name_service}/${id}`).pipe(
      catchError((error) => {
        console.log(error);
        return throwError(() => error);
      })
    );
  }
}
