import { GearResult, GearSetup, WheelSize } from './gear.models';

export function calculateGearResult(setup: GearSetup, cadence: number, wheelSizes: readonly WheelSize[]): GearResult | null {
  const sprockets = setup.cassette.match(/\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const smallestCog = Math.min(...sprockets);
  const largestCog = Math.max(...sprockets);
  const wheel = wheelSizes.find((size) => size.value === setup.wheelSize);

  if (!wheel || !Number.isFinite(smallestCog) || smallestCog <= 0 || largestCog <= 0 || setup.chainring <= 0 || cadence <= 0) return null;

  const speedFor = (cog: number) => (cadence * (setup.chainring / cog) * wheel.circumference * 60) / 1000;
  return { lowSpeed: speedFor(largestCog), highSpeed: speedFor(smallestCog), lowRatio: setup.chainring / largestCog, highRatio: setup.chainring / smallestCog };
}
