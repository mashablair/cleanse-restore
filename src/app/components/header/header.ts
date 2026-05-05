import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AccentPickerComponent } from '../accent-picker/accent-picker';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AccentPickerComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  authService = inject(AuthService);
  mobileMenuOpen = false;

  readonly stripItems = [
    'A guided quarterly reset',
    '30 days · 3 phases · 1 you',
    'For your liver, gut & energy',
    'Made for the doTERRA Cleanse & Restore Kit',
    'Gentle. Guided. Grounded.',
  ];

  toggleMenu() { this.mobileMenuOpen = !this.mobileMenuOpen; }
  closeMenu()  { this.mobileMenuOpen = false; }
}
