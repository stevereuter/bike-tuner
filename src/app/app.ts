import { Component, inject } from '@angular/core';
import { AppHeader } from './app-header/app-header';
import { ComparisonIntro } from './comparison-intro/comparison-intro';
import { ComparisonStore } from './comparison-store';
import { GearSetupCard } from './gear-setup-card/gear-setup-card';
import { GlobalSettings } from './global-settings/global-settings';
import { SpeedComparison } from './speed-comparison/speed-comparison';

@Component({
  imports: [AppHeader, ComparisonIntro, GearSetupCard, GlobalSettings, SpeedComparison],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly store = inject(ComparisonStore);
}
