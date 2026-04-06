import {useMemo} from 'react';

export function useRatingOverlay(rating: number) {
  const stars = useMemo(() => [1, 2, 3, 4, 5], []);
  const isSelected = (star: number) => star <= rating;

  return {
    stars,
    isSelected,
  };
}
