import { createElement } from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon, LucideProps } from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Package;
  return createElement(icon, props);
}
