// Importamos el componente Square, que representará cada casilla individual del tablero
import Square from './Square';

export default function Board(props){
    return <div>
        {
          // Recorremos cada fila de la matriz 'values' (que viene desde App por props).
          // 'rowValues' es una fila (ej. ["-", "-", "-"]) y 'rowIndex' es el índice de fila (0, 1 o 2).
          props.values.map((rowValues, rowIndex)=>{
            // Dentro de cada fila, recorremos sus 3 casillas para renderizar un componente <Square> por cada 'value'.
            // 'columnIndex' es el índice de la columna (0, 1 o 2).
            let row = rowValues.map((value, columnIndex)=>{
              // Pasamos a Square su posición (rowIndex, columnIndex), la función 'appClick' como 'boardClick',
              // una 'key' única para que React rastree cada casilla y su 'value' actual ("-", "X" o "0").
              return <Square rowIndex={rowIndex} columnIndex={columnIndex}
              boardClick={props.appClick} key={rowIndex + "-" + columnIndex} value={value}/>
            })

            // Devolvemos un <div> por fila con una 'key' única para esa fila, conteniendo los 3 <Square>
            return <div key={"row" + rowIndex}>{row}</div>
          })
        }
    </div>
}