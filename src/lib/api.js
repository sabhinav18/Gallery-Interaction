import axios from 'axios';

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const UNSPLASH_API_URL = 'https://api.unsplash.com';

const mockImages = Array.from({ length: 20 }).map((_, i) => ({
  id: `mock-${i}`,
  urls: {
    small: `https://picsum.photos/400/600?random=${i}`,
    regular: `https://picsum.photos/800/1200?random=${i}`,
    full: `https://picsum.photos/1920/1080?random=${i}`,
  },
  alt_description: `Mock Image ${i}`,
  user: {
    name: `Photographer ${i}`,
    username: `user${i}`,
    profile_image: { medium: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}` }
  },
  likes: Math.floor(Math.random() * 100),
}));

export const fetchImages = async ({ pageParam = 1 }) => {
  if (!UNSPLASH_ACCESS_KEY) {
    console.warn("Unsplash API Key not found. Using mock data.");
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      results: mockImages.map(img => ({
        ...img,
        id: `${img.id}-p${pageParam}` // Ensure unique IDs across pages
      })),
      nextPage: pageParam + 1
    };
  }

  const response = await axios.get(`${UNSPLASH_API_URL}/photos`, {
    params: {
      page: pageParam,
      per_page: 20,
      client_id: UNSPLASH_ACCESS_KEY,
    },
  });

  return {
    results: response.data,
    nextPage: pageParam + 1,
  };
};

export const fetchImageById = async (id) => {
    if (!UNSPLASH_ACCESS_KEY) {
        // Find in mock data or generate
        const mock = mockImages.find(img => img.id === id) || {
            ...mockImages[0],
            id: id,
            urls: {
                regular: `https://picsum.photos/800/1200?random=${id}`,
                full: `https://picsum.photos/1920/1080?random=${id}`,
            }
        };
        return mock;
    }

    const response = await axios.get(`${UNSPLASH_API_URL}/photos/${id}`, {
        params: {
            client_id: UNSPLASH_ACCESS_KEY,
        }
    });
    return response.data;
}
