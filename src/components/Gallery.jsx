import React from 'react';
import { useGallery } from '../hooks/useGallery';
import ImageCard from './ImageCard';
import { Loader2 } from 'lucide-react';

export default function Gallery() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useGallery();

  if (status === 'pending') {
    return (
      <div className="flex items-center justify-center h-full min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="text-center p-8 text-red-500">
        Error loading gallery. Please try again later.
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {data.pages.map((page, i) => (
          <React.Fragment key={i}>
            {page.results.map((image) => (
              <ImageCard key={image.id} image={image} />
            ))}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        {hasNextPage ? (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="px-6 py-2.5 rounded-full bg-black text-white font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Loading...
              </>
            ) : (
              'Load More'
            )}
          </button>
        ) : (
          <div className="text-gray-400 text-sm">You've reached the end!</div>
        )}
      </div>
    </div>
  );
}
