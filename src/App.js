import './App.css';
import { useState } from "react";
// Importamos los componentes hijos que representan la cabecera y el tablero del juego
import Header from "./Header";
import Board from "./Board";

// Constantes fuera del componente para evitar repetir cadenas de texto y prevenir errores tipográficos
// (al estar fuera, no se vuelven a crear en cada renderizado)
const PLAYERX = "Player 1 - Xs";
const PLAYER0 = "Player 2 - 0s";

function App() {
  // Estado que controla de quién es el turno actual; empieza jugando el Jugador 1 (PLAYERX)
  const [turn, setTurn] = useState(PLAYERX);

  // Estado que representa el tablero de 3x3 como una matriz (array de 3 filas, cada una con 3 casillas).
  // El guion "-" indica que la casilla está vacía al inicio.
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  // Se ejecuta cuando el usuario pulsa una casilla en Board, recibiendo su fila y columna
  function appClick(rowNumber, columnNumber) {
    console.log("CLICK en " + rowNumber + columnNumber);

    // Hacemos una copia profunda de la matriz para no mutar directamente el estado 'values'
    let valuesCopy = JSON.parse(JSON.stringify(values));

    // Decidimos qué ficha toca poner según de quién sea el turno actual
    let newMovement = turn === PLAYERX ? "X" : "0";

    // Colocamos la ficha en la posición pulsada de la copia
    valuesCopy[rowNumber][columnNumber] = newMovement;

    // Alternamos el turno al otro jugador
    setTurn(turn === PLAYERX ? PLAYER0 : PLAYERX);

    // Guardamos la nueva matriz como estado para que React vuelva a dibujar el tablero
    setValues(valuesCopy);
  }

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      
      {/* Pasamos el turno actual por props a Header para mostrar a quién le toca jugar */}
      <Header turn={turn} />

      {/* Pasamos la matriz del tablero y la función appClick a Board para gestionar los clics */}
      <Board values={values} appClick={appClick} />

    </div>
  );
}

export default App;