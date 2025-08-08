import {
  ChangeDetectionStrategy,
  Component,
  isStandalone,
} from '@angular/core';
import { SidemenuComponentComponent } from './shared/sidemenu-component/sidemenu-component.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, SidemenuComponentComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DashboardComponent {}
