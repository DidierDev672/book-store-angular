import { inject, Injectable } from '@angular/core';
import { HttpClientGenericService } from '../shared/httpClient/http-client-generic.service';
import { Observable } from 'rxjs';
import { Genre } from '../interface/genre/genre.model';

@Injectable({
  providedIn: 'root',
})
export class GenreAllService {
  private httGeneric = inject(HttpClientGenericService);
  private NAME_SERVICE: string = 'genre-all';

  getAllGenre(): Observable<Genre[]> {
    return this.httGeneric.getAll(this.NAME_SERVICE);
  }
}
