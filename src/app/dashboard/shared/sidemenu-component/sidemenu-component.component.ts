import { ChangeDetectionStrategy, Component } from '@angular/core';
import { routes } from '../../../app.routes';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidemenu-component',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidemenu-component.component.html',
  styleUrl: './sidemenu-component.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidemenuComponentComponent {
  public menuItems = routes
    .map((routes) => routes.children ?? [])
    .flat()
    .filter((route) => route && route.path)
    .filter((route) => !route.path?.includes(':'));
}
