# Bike Tuner

Bike Tuner is a single-page Angular app for comparing the low and high ends of two bicycle gear setups. Use it to evaluate a proposed drivetrain change before buying components.

## What It Does

- Compares two setups with a wheel size, front chainring, and cassette range for each.
- Calculates lowest-gear and highest-gear ratios.
- Estimates low- and high-gear speed at a selected cadence.
- Switches speed output between KPH and MPH.
- Saves the current comparison in browser local storage, so it survives page reloads.

Cassette ranges accept a smallest-to-largest tooth count, such as `11-34` or `10-52`.

## Calculation

Speed is calculated from cadence, gear ratio, and estimated wheel circumference:

```text
speed (km/h) = cadence (RPM) x (chainring teeth / cog teeth) x wheel circumference (m) x 60 / 1000
```

The largest cassette cog produces the lowest gear; the smallest cog produces the highest gear. MPH is converted from KPH using `0.621371`.

Wheel circumference values are estimates for common wheel and tire combinations. Actual speed and rollout vary with tire size and pressure.

## Run Locally

Requirements: Node.js 24+ and npm.

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Commands

```bash
npm start       # Start the development server
npm run build   # Create a production build in dist/
npm test        # Run Angular tests, when present
```

## Deploy to GitHub Pages

The GitHub Actions workflow deploys the production build to GitHub Pages whenever
changes are pushed to `master`. You can also run it manually from the Actions tab.
The build uses `/bike-tuner/` as its base path for the project site.

## Structure

- `src/app/comparison-store.ts`: application state, local-storage persistence, wheel options, and calculated results.
- `src/app/gear-calculator.ts`: pure gear-ratio and speed calculation.
- `src/app/gear-setup-card/`: reusable drivetrain-input card used for both setups.
- `src/app/global-settings/`: cadence and speed-unit controls.
- `src/app/speed-comparison/`: output table for the two setups.
- `src/app/app-header/` and `src/app/comparison-intro/`: static page sections.
