import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchImages } from '../lib/api';

export const useGallery = () => {
  return useInfiniteQuery({
    queryKey: ['images'],
    queryFn: fetchImages,
    getNextPageParam: (lastPage, allPages) => lastPage.nextPage,
  });
};
