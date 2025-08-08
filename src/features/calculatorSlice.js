import { createSlice } from '@reduxjs/toolkit';

export const calculatorSlice = createSlice({
  name: 'calculator',
  initialState: {
    number1: '',
    number2: '',
    result: null,
  },
  reducers: {
    setNumber1: (state, action) => {
      state.number1 = action.payload;
    },
    setNumber2: (state, action) => {
      state.number2 = action.payload;
    },
    add: (state) => {
      state.result = Number(state.number1) + Number(state.number2);
    },
    subtract: (state) => {
      state.result = Number(state.number1) - Number(state.number2);
    },
    multiply: (state) => {
      state.result = Number(state.number1) * Number(state.number2);
    },
    divide: (state) => {
      state.result = Number(state.number2) === 0
        ? 'Erreur: division par zéro'
        : Number(state.number1) / Number(state.number2);
    },
    reset: (state) => {
      state.number1 = '';
      state.number2 = '';
      state.result = null;
    },
  },
});

export const {
  setNumber1,
  setNumber2,
  add,
  subtract,
  multiply,
  divide,
  reset,
} = calculatorSlice.actions;

export default calculatorSlice.reducer;
