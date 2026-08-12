import { createSlice } from '@reduxjs/toolkit';

interface IinitialState {
  value: number;
}

const initialState: IinitialState = {
  value: 0             // শুরুর ডেটা
};

const counterSlice = createSlice({
  name: 'counter',        // এই slice-এর নাম

  initialState,

  reducers: {
    // এইগুলাই আসলে actions + reducer একসাথে
    increment: (state) => {
      state.value += 1;    // RTK-তে সরাসরি state বদলানো যায় (immer এর জাদু)
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload; // payload = action এর সাথে পাঠানো ডেটা
    },
  },
});

// প্রতিটা reducer এর জন্য একটা action creator অটো তৈরি হয়
export const { increment, decrement,  } = counterSlice.actions;

// এই reducer টা store-এ যোগ করতে হবে
export default counterSlice.reducer;

