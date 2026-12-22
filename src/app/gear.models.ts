export type SpeedUnit = 'km/h' | 'mph';

export interface GearSetup {
  name: string;
  wheelSize: string;
  chainring: number;
  cassette: string;
}

export interface GearResult {
  lowSpeed: number;
  highSpeed: number;
  lowRatio: number;
  highRatio: number;
}

export interface WheelSize {
  label: string;
  value: string;
  circumference: number;
}

export interface Comparison {
  cadence: number;
  speedUnit: SpeedUnit;
  setups: GearSetup[];
}
