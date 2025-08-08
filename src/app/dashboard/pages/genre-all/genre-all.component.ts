import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { GenreAllService } from '../../services/genre-all.service';
import { Genre } from '../../interface/genre/genre.model';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-genre-all',
  imports: [CommonModule],
  templateUrl: './genre-all.component.html',
  styleUrl: './genre-all.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenreAllComponent implements OnInit {
  private genreAll = inject(GenreAllService);

  genreList = signal<Genre[]>([]);

  ngOnInit(): void {
    this.genreAll.getAllGenre().subscribe({
      next: (data: Genre[]) => {
        this.genreList.set([...data]);
      },
      error: (error: HttpErrorResponse) => console.log(error),
    });
  }
}
