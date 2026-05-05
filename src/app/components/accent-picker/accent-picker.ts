import { Component, inject } from '@angular/core';
import { ThemeService, Accent } from '../../services/theme.service';

@Component({
  selector: 'app-accent-picker',
  standalone: true,
  templateUrl: './accent-picker.html',
  styleUrl: './accent-picker.css',
})
export class AccentPickerComponent {
  theme = inject(ThemeService);
  open = false;

  readonly options: { value: Accent; label: string; swatch: string }[] = [
    { value: 'sage',  label: 'Sage',  swatch: 'oklch(62% 0.055 145)' },
    { value: 'blush', label: 'Blush', swatch: 'oklch(70% 0.07 25)'   },
    { value: 'clay',  label: 'Clay',  swatch: 'oklch(64% 0.075 55)'  },
    { value: 'mint',  label: 'Mint',  swatch: 'oklch(74% 0.065 175)' },
  ];

  toggle()           { this.open = !this.open; }
  pick(v: Accent)    { this.theme.setAccent(v); this.open = false; }
  current()          { return this.options.find(o => o.value === this.theme.accent())!; }
}
