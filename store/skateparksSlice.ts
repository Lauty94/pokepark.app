import { createSlice } from '@reduxjs/toolkit';
import { skateparks } from '@/data/skateparks';

const skateparksSlice = createSlice({
  name: 'skateparks',
  initialState: skateparks,
  reducers: {},
});

export default skateparksSlice.reducer;
