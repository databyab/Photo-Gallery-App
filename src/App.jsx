import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import ErrorMessage from './components/ErrorMessage';
import Gallery from './components/Gallery';
import Spinner from './components/Spinner';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import {
  favouritesInitialState,
  favouritesReducer,
} from './reducers/favouritesReducer';

const LOCAL_STORAGE_KEY = 'photo-gallery-favourites';

function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState('');

  // useReducer is a better fit here than multiple useState calls because
  // favourites have clear actions like loading saved data and toggling an item.
  const [favouritesState, dispatch] = useReducer(
    favouritesReducer,
    favouritesInitialState
  );

  useEffect(() => {
    try {
      const savedFavourites = localStorage.getItem(LOCAL_STORAGE_KEY);

      if (savedFavourites) {
        dispatch({
          type: 'LOAD_FAVOURITES',
          payload: JSON.parse(savedFavourites),
        });
      }
    } catch (storageError) {
      console.error('Failed to read favourites from localStorage:', storageError);
    }
  }, []);

  useEffect(() => {
    // localStorage persistence works by saving the favourites map
    // every time the reducer state changes, so refreshes can restore it.
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify(favouritesState.items)
    );
  }, [favouritesState.items]);

  // useCallback keeps the same handler reference between renders,
  // which is a simple performance improvement when passing it to children.
  const handleSearchChange = useCallback((event) => {
    setSearchTerm(event.target.value);
  }, []);

  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({
      type: 'TOGGLE_FAVOURITE',
      payload: photoId,
    });
  }, []);

  // useMemo avoids recalculating the filtered list unless photos
  // or the search term actually change.
  const filteredPhotos = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return photos;
    }

    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(normalizedSearch)
    );
  }, [photos, searchTerm]);

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Photo Gallery
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Browse photos, search by author, and save your favourites.
          </p>
        </header>

        <div className="mb-8">
          <label htmlFor="search" className="mb-2 block text-sm font-medium text-slate-700">
            Search by author
          </label>
          <input
            id="search"
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Type an author name..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        {loading && <Spinner />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <Gallery
            photos={filteredPhotos}
            favouriteItems={favouritesState.items}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      </div>
    </main>
  );
}

export default App;
