import { useMemo, useState } from 'react';
import { AnimatedCounter } from '../motion/AnimatedCounter';
import { RevealOnScroll } from '../motion/RevealOnScroll';

const RATE_PER_UNIT = 8; // assumed average grid tariff (Rs/unit)
const PEAK_SUN_HOURS = 4.5;
const COST_PER_KW = 55000; // approx installed cost per kW (Rs)
const SQFT_PER_KW = 100;
const CO2_PER_KW_PER_YEAR = 1.5; // tons

export function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(4000);
  const [roofArea, setRoofArea] = useState(500);

  const result = useMemo(() => {
    const monthlyUnits = monthlyBill / RATE_PER_UNIT;
    const dailyUnits = monthlyUnits / 30;
    const idealSystemSize = dailyUnits / PEAK_SUN_HOURS;
    const maxSystemFromRoof = roofArea / SQFT_PER_KW;
    const systemSize = Math.max(0.5, Math.min(idealSystemSize, maxSystemFromRoof));

    const monthlySavings = Math.min(monthlyBill * 0.9, systemSize * PEAK_SUN_HOURS * 30 * RATE_PER_UNIT);
    const annualSavings = monthlySavings * 12;
    const systemCost = systemSize * COST_PER_KW;
    const paybackYears = annualSavings > 0 ? systemCost / annualSavings : 0;
    const co2Offset = systemSize * CO2_PER_KW_PER_YEAR;

    return {
      systemSize: Math.round(systemSize * 10) / 10,
      monthlySavings: Math.round(monthlySavings),
      paybackYears: Math.round(paybackYears * 10) / 10,
      co2Offset: Math.round(co2Offset * 10) / 10,
    };
  }, [monthlyBill, roofArea]);

  return (
    <RevealOnScroll>
      <div className="overflow-hidden rounded-3xl border border-border/60 bg-surface p-6 shadow-accent dark:bg-dark-surface dark:border-white/10 lg:p-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Inputs */}
          <div>
            <h3 className="text-h3 text-ink dark:text-white">Solar Savings Calculator</h3>
            <p className="mt-2 text-sm text-ink-secondary dark:text-white/60">
              Move the sliders to see your estimated solar system size and savings.
            </p>

            <div className="mt-8 space-y-8">
              <div>
                <div className="mb-2 flex justify-between text-sm font-semibold text-ink dark:text-white">
                  <span>Monthly Electricity Bill</span>
                  <span className="text-accent-dark dark:text-accent">₹{monthlyBill.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={100}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-border accent-accent dark:bg-white/10"
                  style={{
                    background: `linear-gradient(to right, #F59E0B ${((monthlyBill - 500) / (20000 - 500)) * 100}%, var(--color-border) 0%)`,
                  }}
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm font-semibold text-ink dark:text-white">
                  <span>Available Roof Area</span>
                  <span className="text-accent-dark dark:text-accent">{roofArea.toLocaleString('en-IN')} sq ft</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={5000}
                  step={50}
                  value={roofArea}
                  onChange={(e) => setRoofArea(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-border accent-accent dark:bg-white/10"
                  style={{
                    background: `linear-gradient(to right, #F59E0B ${((roofArea - 100) / (5000 - 100)) * 100}%, var(--color-border) 0%)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Outputs */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Recommended System Size', value: result.systemSize, suffix: ' kW', decimals: 1 },
              { label: 'Estimated Monthly Savings', value: result.monthlySavings, prefix: '₹', decimals: 0 },
              { label: 'Payback Period', value: result.paybackYears, suffix: ' yrs', decimals: 1 },
              { label: 'CO₂ Offset / Year', value: result.co2Offset, suffix: ' tons', decimals: 1 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 p-5 dark:from-accent/15 dark:to-transparent"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-ink-tertiary">{stat.label}</p>
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  className="mt-3 text-3xl font-extrabold text-accent-dark dark:text-accent"
                />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-xs text-ink-tertiary">
          * Estimates are illustrative, based on average tariffs and sun-hours. Actual results depend on site survey.
        </p>
      </div>
    </RevealOnScroll>
  );
}
