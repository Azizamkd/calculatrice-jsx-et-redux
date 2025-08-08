import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setNumber1,
  setNumber2,
  add,
  subtract,
  multiply,
  divide,
  reset,
} from './features/calculatorSlice';

function App() {
  const { number1, number2, result } = useSelector((state) => state.calculator);
  const dispatch = useDispatch();

  return (
    <div style={styles.container}>
      <h2>🧮 Calculatrice Redux</h2>

      <input
        type="number"
        placeholder="Nombre 1"
        value={number1}
        onChange={(e) => dispatch(setNumber1(e.target.value))}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="Nombre 2"
        value={number2}
        onChange={(e) => dispatch(setNumber2(e.target.value))}
        style={styles.input}
      />

      <div style={styles.buttonContainer}>
        <button onClick={() => dispatch(add())} style={styles.button}>+</button>
        <button onClick={() => dispatch(subtract())} style={styles.button}>-</button>
        <button onClick={() => dispatch(multiply())} style={styles.button}>×</button>
        <button onClick={() => dispatch(divide())} style={styles.button}>÷</button>
        <button onClick={() => dispatch(reset())} style={styles.resetButton}>Reset</button>
      </div>

      <h3>Résultat : {result !== null ? result : '--'}</h3>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'Arial',
  },
  input: {
    margin: '10px',
    padding: '10px',
    width: '200px',
    fontSize: '16px',
  },
  buttonContainer: {
    marginTop: '20px',
  },
  button: {
    margin: '5px',
    padding: '10px 20px',
    fontSize: '18px',
    cursor: 'pointer',
  },
  resetButton: {
    margin: '5px',
    padding: '10px 20px',
    backgroundColor: '#f44336',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer',
  }
};

export default App;
