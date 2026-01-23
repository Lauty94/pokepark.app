import { createSlice } from '@reduxjs/toolkit';
import { SKATEPARKS } from '@/constants/skateparks';

const skateparksSlice = createSlice({
  name: 'skateparks',
  initialState: {
    list: SKATEPARKS,
    favorites: [] as string[],
  },
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(fav => fav !== id);
      } else {
        state.favorites.push(id);
      }
    },
  },
});

export const { toggleFavorite } = skateparksSlice.actions;
export default skateparksSlice.reducer;
