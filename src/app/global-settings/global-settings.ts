import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpeedUnit } from '../gear.models';

@Component({
  selector: 'app-global-settings',
  imports: [FormsModule],
  templateUrl: './global-settings.html',
  styleUrl: './global-settings.scss',
})
export class GlobalSettings {
  @Input({ required: true }) cadence!: number;
  @Input({ required: true }) speedUnit!: SpeedUnit;
  @Output() cadenceChange = new EventEmitter<number>();
  @Output() speedUnitChange = new EventEmitter<SpeedUnit>();
}
