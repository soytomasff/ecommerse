import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header-menu',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div class="header-menu">

      <button mat-icon-button>
        <mat-icon>favorite</mat-icon>
      </button>

      <button mat-icon-button>
        <mat-icon>shopping_cart</mat-icon>
      </button>

      

      <button mat-stroked-button>
        Iniciar sesión
      </button>

      <button mat-flat-button color="primary">
        Cerrar sesión
      </button>

    </div>
  `,
  styles: [`
    .header-menu {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `],
})
export class HeaderMenu {}