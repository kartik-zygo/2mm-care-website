import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface StateTile {
  name: string;
  abbr: string;
  col: number;
  row: number;
  active: boolean;
  stat: string;
}

const states: StateTile[] = [
  { name: 'Jammu & Kashmir', abbr: 'JK', col: 2, row: 0, active: false, stat: 'Coming Soon' },
  { name: 'Punjab', abbr: 'PB', col: 1, row: 1, active: false, stat: 'Coming Soon' },
  { name: 'Himachal Pradesh', abbr: 'HP', col: 2, row: 1, active: false, stat: 'Coming Soon' },
  { name: 'Uttarakhand', abbr: 'UK', col: 3, row: 1, active: false, stat: 'Coming Soon' },
  { name: 'Arunachal Pradesh', abbr: 'AR', col: 6, row: 1, active: false, stat: 'Coming Soon' },
  { name: 'Rajasthan', abbr: 'RJ', col: 0, row: 2, active: false, stat: 'Coming Soon' },
  { name: 'Haryana', abbr: 'HR', col: 1, row: 2, active: false, stat: 'Coming Soon' },
  { name: 'Uttar Pradesh', abbr: 'UP', col: 2, row: 2, active: true, stat: '80+ institutions served' },
  { name: 'Sikkim', abbr: 'SK', col: 5, row: 2, active: false, stat: 'Coming Soon' },
  { name: 'Assam', abbr: 'AS', col: 6, row: 2, active: false, stat: 'Coming Soon' },
  { name: 'Uttar Pradesh (East)', abbr: 'UP', col: 2, row: 3, active: true, stat: '80+ institutions served' },
  { name: 'Bihar', abbr: 'BR', col: 3, row: 3, active: true, stat: '40+ institutions served' },
  { name: 'West Bengal', abbr: 'WB', col: 4, row: 3, active: true, stat: '60+ institutions served' },
  { name: 'Meghalaya', abbr: 'ML', col: 5, row: 3, active: false, stat: 'Coming Soon' },
  { name: 'Nagaland', abbr: 'NL', col: 6, row: 3, active: false, stat: 'Coming Soon' },
  { name: 'Gujarat', abbr: 'GJ', col: 0, row: 4, active: false, stat: 'Coming Soon' },
  { name: 'Madhya Pradesh', abbr: 'MP', col: 1, row: 4, active: true, stat: '120+ institutions served' },
  { name: 'Chhattisgarh', abbr: 'CG', col: 2, row: 4, active: true, stat: 'HQ — 200+ institutions served' },
  { name: 'Jharkhand', abbr: 'JH', col: 3, row: 4, active: true, stat: '50+ institutions served' },
  { name: 'Gujarat (South)', abbr: 'GJ', col: 0, row: 5, active: false, stat: 'Coming Soon' },
  { name: 'Maharashtra', abbr: 'MH', col: 1, row: 5, active: true, stat: '90+ institutions served' },
  { name: 'Odisha', abbr: 'OD', col: 3, row: 5, active: true, stat: '70+ institutions served' },
  { name: 'Maharashtra (South)', abbr: 'MH', col: 1, row: 6, active: true, stat: '90+ institutions served' },
  { name: 'Telangana', abbr: 'TG', col: 2, row: 6, active: true, stat: '55+ institutions served' },
  { name: 'Andhra Pradesh', abbr: 'AP', col: 3, row: 6, active: false, stat: 'Coming Soon' },
  { name: 'Karnataka', abbr: 'KA', col: 1, row: 7, active: false, stat: 'Coming Soon' },
  { name: 'Andhra Pradesh (South)', abbr: 'AP', col: 2, row: 7, active: false, stat: 'Coming Soon' },
  { name: 'Kerala', abbr: 'KL', col: 1, row: 8, active: false, stat: 'Coming Soon' },
  { name: 'Tamil Nadu', abbr: 'TN', col: 2, row: 8, active: false, stat: 'Coming Soon' },
];

export function IndiaCoverageMap() {
  const [hovered, setHovered] = useState<StateTile | null>(null);

  return (
    <div className="relative">
      <div
        className="mx-auto grid w-full max-w-md gap-1.5"
        style={{ gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gridTemplateRows: 'repeat(9, minmax(0, 1fr))' }}
      >
        {states.map((s, i) => (
          <motion.button
            key={`${s.abbr}-${i}`}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02, duration: 0.3 }}
            onMouseEnter={() => setHovered(s)}
            onMouseLeave={() => setHovered(null)}
            style={{
              gridColumn: s.col + 1,
              gridRow: s.row + 1,
              background: s.active ? 'linear-gradient(135deg, #3B82F6, #60A5FA)' : undefined,
            }}
            className={cn(
              'flex aspect-square items-center justify-center rounded-md text-[10px] font-bold transition-colors',
              s.active ? 'text-white hover:brightness-110' : 'bg-white/10 text-white/40 hover:bg-white/20'
            )}
          >
            {s.abbr}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none absolute left-1/2 top-full mt-4 w-max max-w-xs -translate-x-1/2 rounded-xl bg-white px-4 py-2.5 text-center shadow-xl"
          >
            <p className="text-sm font-bold text-ink">{hovered.name}</p>
            <p className="text-xs text-ink-secondary">{hovered.stat}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
