const STORAGE_KEY = 'lux_studio_albums';

const defaultAlbums = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Collection ${i + 1}`,
    coverImage: `https://images.unsplash.com/photo-${1500000000000 + i * 1000}?q=80&w=800&auto=format&fit=crop`,
    images: [] // Array of { id, url, title }
}));

export const getAlbums = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultAlbums));
        return defaultAlbums;
    }
    return JSON.parse(stored);
};

export const updateAlbumTitle = (id, newTitle) => {
    const albums = getAlbums();
    const index = albums.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
        albums[index].title = newTitle;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    }
};

export const addImageToAlbum = (id, image) => {
    const albums = getAlbums();
    const index = albums.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
        albums[index].images.push({
            id: Date.now(),
            ...image
        });
        // Set first image as cover if not set or using default
        if (!albums[index].coverImage || albums[index].coverImage.includes('unsplash')) {
            albums[index].coverImage = image.url;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    }
};

export const updateAlbumCover = (id, imageUrl) => {
    const albums = getAlbums();
    const index = albums.findIndex(a => a.id === parseInt(id));
    if (index !== -1) {
        albums[index].coverImage = imageUrl;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    }
};

export const getAlbumById = (id) => {
    const albums = getAlbums();
    return albums.find(a => a.id === parseInt(id));
};
