import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { debounceTime, delay, Observable, of } from 'rxjs';

import { environment } from '@env/environments'; 


@Injectable({
  providedIn: 'root'
})
export class Api {
  
  constructor(private http: HttpClient) { }

  public ping(): Observable<any> {
    const url = `${environment.apiUrl}/ping`;

    return this.http.get(url);
  }
}
