import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GearResult, GearSetup, WheelSize } from '../gear.models';

@Component({
  selector: 'app-gear-setup-card',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './gear-setup-card.html',
  styleUrl: './gear-setup-card.scss',
})
export class GearSetupCard {
  @Input({ required: true }) setup!: GearSetup;
  @Input({ required: true }) wheelSizes!: readonly WheelSize[];
  @Input({ required: true }) result: GearResult | null = null;
  @Input({ required: true }) number!: number;
  @Input() highlighted = false;
  @Output() setupChange = new EventEmitter<GearSetup>();

  protected update(changes: Partial<GearSetup>): void {
    this.setupChange.emit({ ...this.setup, ...changes });
  }
}
