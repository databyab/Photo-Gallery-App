export const favouritesInitialState = {
  items: {},
};

export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'LOAD_FAVOURITES':
      return {
        ...state,
        items: action.payload,
      };
    case 'TOGGLE_FAVOURITE': {
      const photoId = action.payload;
      const nextItems = { ...state.items };

      if (nextItems[photoId]) {
        delete nextItems[photoId];
      } else {
        nextItems[photoId] = true;
      }

      return {
        ...state,
        items: nextItems,
      };
    }
    default:
      return state;
  }
}
