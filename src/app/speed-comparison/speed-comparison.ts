import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { GearResult, GearSetup, SpeedUnit } from '../gear.models';

@Component({
  selector: 'app-speed-comparison',
  imports: [DecimalPipe],
  templateUrl: './speed-comparison.html',
  styleUrl: './speed-comparison.scss',
})
export class SpeedComparison {
  @Input({ required: true }) firstSetup!: GearSetup;
  @Input({ required: true }) secondSetup!: GearSetup;
  @Input({ required: true }) firstResult!: GearResult;
  @Input({ required: true }) secondResult!: GearResult;
  @Input({ required: true }) cadence!: number;
  @Input({ required: true }) speedUnit!: SpeedUnit;

  protected readonly edges: { label: string; speed: 'lowSpeed' | 'highSpeed'; style: string }[] = [
    { label: 'Lowest gear', speed: 'lowSpeed', style: 'low' },
    { label: 'Highest gear', speed: 'highSpeed', style: 'high' },
  ];

  protected displaySpeed(speedInKph: number): number {
    return this.speedUnit === 'mph' ? speedInKph * 0.621371 : speedInKph;
  }

  protected difference(first: number, second: number): number {
    return second - first;
  }
}
