import { CommonModule } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';

@Component({
  selector: 'app-title-component',
  imports: [CommonModule],
  templateUrl: './title-component.component.html',
  styleUrl: './title-component.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitleComponentComponent {
  @Input({ required: true }) title: string = '';
  @Input({ transform: booleanAttribute }) withShadow: boolean = false;
}
