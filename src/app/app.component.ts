import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { LoadingService } from './core/services/loading.service';
import { LuxuryLoaderComponent } from './shared/components/luxury-loader/luxury-loader.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, LuxuryLoaderComponent],
  template: `
    <app-luxury-loader></app-luxury-loader>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  private router = inject(Router);
  private loadingService = inject(LoadingService);

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loadingService.startRequest('Navigating atelier...');
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.loadingService.endRequest();
      }
    });
  }
}
