import { BookOpen, Building2, Compass, Trophy } from 'lucide-react';
import type { LocationCategory } from '../data/locations';

interface CategoryIconProps {
  category: LocationCategory;
  className?: string;
}

export function CategoryIcon({ category, className = 'w-4 h-4' }: CategoryIconProps) {
  switch (category) {
    case 'hoc-tap':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'the-thao':
      return <Trophy className={className} aria-hidden="true" />;
    case 'hanh-chinh':
      return <Building2 className={className} aria-hidden="true" />;
    case 'tien-ich':
      return <Compass className={className} aria-hidden="true" />;
  }
}
