# Photo Gallery Assignment 

Live: https://photo-gallery-app-databyab.vercel.app

A small React gallery app built with Vite and Tailwind CSS.

It pulls a list of photos from the Picsum API, lets you filter them by author name, and stores favourites in `localStorage` so they survive a page refresh.

## What the app does

- Fetches 30 photos from `https://picsum.photos/v2/list?limit=30`
- Shows loading and error states while the request is in progress
- Filters the gallery on the client as you type in the search box
- Lets you favourite and unfavourite photos
- Persists favourites in the browser with `localStorage`

## Tech stack

- React 18
- Vite
- Tailwind CSS

## Running the project

Install dependencies if needed:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    ErrorMessage.jsx
    Gallery.jsx
    PhotoCard.jsx
    Spinner.jsx
  hooks/
    useFetchPhotos.js
  reducers/
    favouritesReducer.js
  App.jsx
  index.css
  main.jsx
```

## How it is put together

### `useFetchPhotos`

The data fetching lives in a custom hook: `src/hooks/useFetchPhotos.js`.

That hook:

- requests the photo list on first render
- tracks `loading`, `error`, and `photos`
- uses `AbortController` so the request can be cancelled if the component unmounts

### Favourites state

Favourites are handled with `useReducer` instead of several `useState` calls.

The reducer currently supports two actions:

- `LOAD_FAVOURITES` to hydrate saved data from `localStorage`
- `TOGGLE_FAVOURITE` to add or remove a photo id

The stored shape is a simple object map:

```js
{
  "12": true,
  "18": true
}
```

### Search

Search is client-side and matches the `author` field from the fetched photos. The filtering is memoized in `App.jsx` so the list is only recalculated when the photos or search term change.

## Notes and tradeoffs

- The app uses the Picsum response as-is, which keeps the code simple but means image sizing depends on the remote URLs.
- Search only checks author names right now.
- Favourites are browser-specific because they are stored locally, not in a backend.
- There is no pagination yet; the app intentionally works with a small fixed batch of 30 images.

## Possible next improvements

- Add pagination or infinite scroll
- Add a favourites-only filter
- Debounce the search input
- Add tests for the reducer and fetching hook
- Show more metadata per photo

## Author note

This project keeps the logic intentionally straightforward. The main goal was to separate concerns clearly:

- fetching in a custom hook
- favourites in a reducer
- presentation in small components

That made the app easier to reason about without overengineering it.
