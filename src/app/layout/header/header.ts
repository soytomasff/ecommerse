import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HeaderMenu } from '../header-menu/header-menu';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, HeaderMenu],
  template: `
    <mat-toolbar class="elevated">
      <div class="toolbar-content">
        <span>Menu principal</span>
        <app-header-menu></app-header-menu>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .toolbar-content {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  `],
})
export class HeaderComponent {}