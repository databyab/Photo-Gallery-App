function PhotoCard({ photo, isFavourite, onToggleFavourite }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="h-64 w-full object-cover"
      />

      <div className="flex items-center justify-between gap-4 p-4">
        <div>
          <p className="text-sm text-slate-500">Author</p>
          <h2 className="text-base font-semibold text-slate-900">{photo.author}</h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavourite(photo.id)}
          className={`rounded-full p-2 transition ${
            isFavourite
              ? 'bg-rose-100 text-rose-500'
              : 'bg-slate-100 text-slate-400 hover:text-rose-500'
          }`}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.899-2.351-5.25-5.25-5.25A5.233 5.233 0 0 0 12 4.523 5.233 5.233 0 0 0 8.25 3C5.351 3 3 5.351 3 8.25c0 7.22 9 12.75 9 12.75s9-5.53 9-12.75Z"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default PhotoCard;
