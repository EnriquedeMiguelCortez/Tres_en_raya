import './App.css';
import { useState } from "react";
// Importamos los componentes hijos que representan la cabecera y el tablero del juego
import Header from "./Header";
import Board from "./Board";

// Constantes fuera del componente 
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

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      
      {/* Pasamos el turno actual por props a Header para mostrar a quién le toca jugar */}
      <Header turn={turn} />

      {/* Pasamos la matriz del tablero por props a Board para que dibuje las casillas */}
      <Board values={values} />

    </div>
  );
}

export default App;