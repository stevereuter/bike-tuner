import { Injectable, computed, effect, signal } from '@angular/core';
import { calculateGearResult } from './gear-calculator';
import { Comparison, GearSetup, SpeedUnit, WheelSize } from './gear.models';

@Injectable({ providedIn: 'root' })
export class ComparisonStore {
  private readonly storageKey = 'bike-tuner-comparison';
  private readonly state = signal<Comparison>(this.loadComparison());

  readonly wheelSizes: readonly WheelSize[] = [
    { label: '700c road / gravel', value: '700c', circumference: 2.105 },
    { label: '29 in mountain', value: '29', circumference: 2.330 },
    { label: '27.5 in mountain', value: '27.5', circumference: 2.190 },
    { label: '650b road / gravel', value: '650b', circumference: 2.000 },
    { label: '26 in mountain', value: '26', circumference: 2.070 },
    { label: '24 in mountain', value: '24', circumference: 1.910 },
  ];
  readonly comparison = this.state.asReadonly();
  readonly results = computed(() => {
    const comparison = this.state();
    return comparison.setups.map((setup) => calculateGearResult(setup, comparison.cadence, this.wheelSizes));
  });

  constructor() {
    effect(() => this.saveComparison(this.state()));
  }

  updateCadence(cadence: number): void {
    this.state.update((comparison) => ({ ...comparison, cadence }));
  }

  updateSpeedUnit(speedUnit: SpeedUnit): void {
    this.state.update((comparison) => ({ ...comparison, speedUnit }));
  }

  updateSetup(index: number, setup: GearSetup): void {
    this.state.update((comparison) => ({ ...comparison, setups: comparison.setups.map((current, currentIndex) => currentIndex === index ? setup : current) }));
  }

  private loadComparison(): Comparison {
    const fallback = this.defaultComparison();

    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey) ?? 'null') as Partial<Comparison> | null;
      if (!saved || !Array.isArray(saved.setups) || saved.setups.length !== fallback.setups.length) return fallback;
      if (typeof saved.cadence !== 'number' || saved.cadence <= 0 || (saved.speedUnit !== 'km/h' && saved.speedUnit !== 'mph')) return fallback;
      if (!saved.setups.every((setup) => typeof setup.name === 'string' && typeof setup.wheelSize === 'string' && typeof setup.chainring === 'number' && typeof setup.cassette === 'string')) return fallback;

      return saved as Comparison;
    } catch {
      return fallback;
    }
  }

  private saveComparison(comparison: Comparison): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(comparison));
    } catch {
      // The calculator remains usable if browser storage is unavailable.
    }
  }

  private defaultComparison(): Comparison {
    return {
      cadence: 90,
      speedUnit: 'km/h',
      setups: [
        { name: 'Current setup', wheelSize: '700c', chainring: 50, cassette: '11-34' },
        { name: 'New setup', wheelSize: '700c', chainring: 46, cassette: '11-36' },
      ],
    };
  }
}
