import type { Category } from './types';

export const categories: Category[] = [
  {
    id: 'chimneys',
    name: 'Kitchen Chimneys',
    shortName: 'Chimneys',
    tagline: 'Auto-clean, motion-sensor kitchen chimneys',
    description:
      'Premium 90cm wall-mounted chimneys with motion-sensor touch panels, heat auto-clean technology and powerful 1200-1600 m³/hr suction.',
    gradientFrom: '#0EA5E9',
    gradientTo: '#0D9488',
    icon: 'Wind',
  },
  {
    id: 'hobs',
    name: 'Gas Hobs & Cooktops',
    shortName: 'Hobs & Cooktops',
    tagline: 'Toughened glass hobs with Italian burners',
    description:
      '3 & 4 burner toughened glass gas hobs with fuel-efficient HD brass burners, plus advanced infrared induction cooktops.',
    gradientFrom: '#F97316',
    gradientTo: '#EF4444',
    icon: 'Flame',
  },
  {
    id: 'tvs',
    name: 'Smart TVs',
    shortName: 'Smart TVs',
    tagline: '24" to 86" Android Smart TVs',
    description:
      'Full range of Android-powered Smart TVs from HD to 4K Ultra HD, with Dolby-grade audio and immersive display technology.',
    gradientFrom: '#7C3AED',
    gradientTo: '#4F46E5',
    icon: 'Tv',
  },
  {
    id: 'signage',
    name: 'Smart Displays & Digital Signage',
    shortName: 'Digital Signage',
    tagline: '24" to 75" interactive & signage displays',
    description:
      'Digital signage displays, standees and smart classroom panels for institutions, retail and corporate spaces.',
    gradientFrom: '#0EA5E9',
    gradientTo: '#2563EB',
    icon: 'MonitorPlay',
  },
];

export const getCategory = (id: string) => categories.find((c) => c.id === id);
