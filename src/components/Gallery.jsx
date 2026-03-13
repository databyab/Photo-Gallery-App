import PhotoCard from './PhotoCard';

function Gallery({ photos, favouriteItems, onToggleFavourite }) {
  if (photos.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
        No photos match your search.
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourite={Boolean(favouriteItems[photo.id])}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </section>
  );
}

export default Gallery;
